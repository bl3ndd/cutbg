import type { PDFDocumentProxy, PDFPageProxy } from 'pdfjs-dist/legacy/build/pdf.mjs'
import { PdfToolError, ENCRYPTED_MSG } from './pdf'

// Только legacy-сборка: modern-билд pdfjs-dist 6 зовёт Map.prototype.getOrInsertComputed
// и Math.sumPrecise — в Chrome 141 / Safari их нет, getDocument падает на любом PDF.
async function loadPdfjs() {
  const [lib, worker] = await Promise.all([
    import('pdfjs-dist/legacy/build/pdf.mjs'),
    import('pdfjs-dist/legacy/build/pdf.worker.min.mjs?url'),
  ])
  lib.GlobalWorkerOptions.workerSrc = worker.default
  return lib
}

// wasm (JBIG2/JPX/ICC), CMap'ы и стандартные шрифты раздаются статикой из /pdfjs/
// (nitro.publicAssets в nuxt.config). Без них сканы JBIG2/CCITT/JPX рендерятся
// пустыми, а CJK-текст пропадает. URL абсолютные: воркер резолвит относительные
// от своего адреса, а useWorkerFetch включается только для http(s).
export function pdfjsAssetOptions(base: string) {
  const root = new URL('/pdfjs/', base).href
  return {
    wasmUrl: `${root}wasm/`,
    cMapUrl: `${root}cmaps/`,
    cMapPacked: true,
    standardFontDataUrl: `${root}standard_fonts/`,
    iccUrl: `${root}iccs/`,
  }
}

export async function openPdfjs(data: Uint8Array): Promise<PDFDocumentProxy> {
  const lib = await loadPdfjs()
  try {
    return await lib.getDocument({ data, ...pdfjsAssetOptions(location.href) }).promise
  } catch (err) {
    // запароленный PDF — говорим прямо, а не «невалидный файл»
    if ((err as Error)?.name === 'PasswordException') throw new PdfToolError(ENCRYPTED_MSG, 'ui.pdf.errors.encrypted')
    throw err
  }
}

// Освободить документ и его воркер-сторону. В pdf.js 6 у PDFDocumentProxy больше нет
// destroy() — вызов падал «destroy is not a function» и документ так и висел в
// памяти воркера; рвать надо через loadingTask.
export function closePdf(pdf: PDFDocumentProxy | null | undefined) {
  pdf?.loadingTask.destroy().catch(() => {})
}

// iOS Safari не даёт canvas больше 16 777 216 px (4096²) — сверх лимита toBlob
// отдаёт null или пустую картинку. Плюс сторона ≤ 16384 (лимит Firefox/WebKit).
export const MAX_CANVAS_PIXELS = 16_777_216
const MAX_CANVAS_SIDE = 16_384

// Понижает масштаб так, чтобы холст влез в лимиты; страница в поинтах при scale=1.
export function capScale(width: number, height: number, scale: number, maxPixels = MAX_CANVAS_PIXELS): number {
  let s = scale
  const area = width * height * s * s
  if (area > maxPixels) s = Math.sqrt(maxPixels / (width * height))
  const side = Math.max(width, height) * s
  if (side > MAX_CANVAS_SIDE) s = MAX_CANVAS_SIDE / Math.max(width, height)
  // floor размеров холста не должен вылезти за лимит из-за округления
  return s < scale ? s * 0.999 : s
}

// Рендер одной страницы в Blob с капом площади. null от toBlob = холст не
// поместился в память — это ошибка, а не повод молча выкинуть страницу.
export async function renderPageToBlob(
  page: PDFPageProxy,
  scale: number,
  type: 'image/jpeg' | 'image/png',
  quality: number,
): Promise<Blob> {
  const base = page.getViewport({ scale: 1 })
  const viewport = page.getViewport({ scale: capScale(base.width, base.height, scale) })
  const canvas = document.createElement('canvas')
  canvas.width = Math.max(1, Math.floor(viewport.width))
  canvas.height = Math.max(1, Math.floor(viewport.height))
  const ctx = canvas.getContext('2d')
  const fail = () => new PdfToolError(
      `Page ${page.pageNumber} could not be rendered — it may be too large for this device.`,
      'ui.pdf.errors.renderPage',
      { n: page.pageNumber },
    )
  if (!ctx) throw fail()
  try {
    if (type === 'image/jpeg') {
      ctx.fillStyle = '#ffffff' // JPG без прозрачности
      ctx.fillRect(0, 0, canvas.width, canvas.height)
    }
    await page.render({ canvas, canvasContext: ctx, viewport, background: type === 'image/jpeg' ? '#ffffff' : undefined }).promise
    const blob = await new Promise<Blob | null>((r) => canvas.toBlob(r, type, quality))
    if (!blob) throw fail()
    return blob
  } finally {
    // отдаём память холста сразу — на iOS иначе копится до GC и вкладка падает
    canvas.width = canvas.height = 0
    page.cleanup()
  }
}
