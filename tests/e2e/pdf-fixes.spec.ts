import { test, expect, type Page } from './base'
import {
  PDFDocument,
  PDFHexString,
  PDFString,
  PDFRawStream,
  PDFArray,
  PDFRef,
  degrees,
  decodePDFRawStream,
  beginText,
  endText,
  setFontAndSize,
  moveText,
  showText,
} from 'pdf-lib'

const pdfFile = (name: string, buffer: Buffer) => ({ name, mimeType: 'application/pdf', buffer })

// Скачиваем результат прямо из blob: URL ссылки «Download».
async function downloadBytes(page: Page): Promise<Uint8Array> {
  const href = await page.locator('a[download]').first().getAttribute('href')
  const arr = await page.evaluate(async (u) => Array.from(new Uint8Array(await (await fetch(u!)).arrayBuffer())), href)
  return Uint8Array.from(arr)
}

// Пока идёт пересчёт, ссылки нет (или она старая/отозванная) — тогда null, poll повторит.
async function firstPageSize(page: Page): Promise<number[] | null> {
  try {
    const p = (await PDFDocument.load(await downloadBytes(page))).getPage(0)
    return [Math.round(p.getWidth()), Math.round(p.getHeight())]
  } catch {
    return null
  }
}
async function firstLabel(page: Page): Promise<string | null> {
  try {
    const s = contentStreams(await PDFDocument.load(await downloadBytes(page)), 0)
    return s[s.length - 1].match(/(<[0-9A-F]+>) Tj/i)?.[1] ?? null
  } catch {
    return null
  }
}

// Текст потоков контента страницы, последний — тот, что дописал тул.
function contentStreams(doc: PDFDocument, pageIdx: number): string[] {
  const contents = doc.getPage(pageIdx).node.Contents()
  const refs = contents instanceof PDFArray ? contents.asArray() : [contents]
  return refs.map((r) => {
    const s = doc.context.lookup(r as PDFRef) as PDFRawStream
    return Buffer.from(decodePDFRawStream(s).decode()).toString('latin1')
  })
}

type M = [number, number, number, number, number, number]
const mul = (m: M, n: M): M => [
  m[0] * n[0] + m[1] * n[2], m[0] * n[1] + m[1] * n[3],
  m[2] * n[0] + m[3] * n[2], m[2] * n[1] + m[3] * n[3],
  m[4] * n[0] + m[5] * n[2] + n[4], m[4] * n[1] + m[5] * n[3] + n[5],
]
const apply = (m: M, x: number, y: number) => [m[0] * x + m[2] * y + m[4], m[1] * x + m[3] * y + m[5]]
// итоговая матрица всех cm в потоке (PDF: CTM' = M × CTM)
function ctm(stream: string): M {
  let m: M = [1, 0, 0, 1, 0, 0]
  for (const g of stream.matchAll(/((?:-?[\d.]+\s+){6})cm/g)) m = mul(g[1].trim().split(/\s+/).map(Number) as M, m)
  return m
}

// Страница 600×800, видимая часть — CropBox 100,200 300×400, повёрнута на 90°.
// Читатель видит её как 400×300 (альбом).
async function rotatedCroppedPdf(): Promise<Buffer> {
  const d = await PDFDocument.create()
  const p = d.addPage([600, 800])
  p.setCropBox(100, 200, 300, 400)
  p.setRotation(degrees(90))
  const q = d.addPage([500, 300])
  q.setRotation(degrees(270))
  return Buffer.from(await d.save())
}

// pdf-lib не шифрует, но /Encrypt в трейлере с нулевыми O/U — это «запароленный»
// для pdf-lib (isEncrypted) и для pdf.js (пустой пароль не подходит → PasswordException).
async function encryptedPdf(): Promise<Buffer> {
  const d = await PDFDocument.create()
  d.addPage([200, 200])
  const zeros = PDFHexString.of('00'.repeat(32))
  d.context.trailerInfo.Encrypt = d.context.register(
    d.context.obj({ Filter: 'Standard', V: 1, R: 2, Length: 40, P: -44, O: zeros, U: zeros }),
  )
  d.context.trailerInfo.ID = d.context.obj([PDFHexString.of('00'.repeat(16)), PDFHexString.of('00'.repeat(16))])
  return Buffer.from(await d.save({ useObjectStreams: false }))
}

async function drawSignature(page: Page) {
  const pad = page.locator('canvas')
  await expect(pad).toBeVisible()
  const box = (await pad.boundingBox())!
  await page.mouse.move(box.x + 30, box.y + box.height / 2)
  await page.mouse.down()
  await page.mouse.move(box.x + box.width - 30, box.y + box.height / 2, { steps: 8 })
  await page.mouse.up()
}

test('sign-pdf places the signature upright inside the CropBox of a rotated page', async ({ page }) => {
  await page.goto('/sign-pdf')
  await page.setInputFiles('input[type=file]', pdfFile('rot.pdf', await rotatedCroppedPdf()))
  await drawSignature(page)
  await page.locator('input[type=number]').fill('1')
  await page.getByRole('button', { name: /place signature/i }).click()
  await expect(page.locator('a[download]').first()).toBeVisible({ timeout: 20000 })

  const out = await PDFDocument.load(await downloadBytes(page))
  const streams = contentStreams(out, 0)
  const m = ctm(streams[streams.length - 1])
  const corners = [apply(m, 0, 0), apply(m, 1, 0), apply(m, 0, 1), apply(m, 1, 1)]
  for (const [x, y] of corners) {
    expect(x).toBeGreaterThanOrEqual(100 - 0.01)
    expect(x).toBeLessThanOrEqual(400 + 0.01)
    expect(y).toBeGreaterThanOrEqual(200 - 0.01)
    expect(y).toBeLessThanOrEqual(600 + 0.01)
  }
  // ось x картинки после /Rotate 90 должна смотреть вправо у читателя = +y страницы
  const [ox, oy] = apply(m, 0, 0)
  const [ax, ay] = apply(m, 1, 0)
  expect(Math.abs(ax - ox)).toBeLessThan(0.01)
  expect(ay - oy).toBeGreaterThan(0)
  // «bottom right» у читателя на /Rotate 90 — это правый верхний угол CropBox
  const maxX = Math.max(...corners.map((c) => c[0]))
  const maxY = Math.max(...corners.map((c) => c[1]))
  expect(400 - maxX).toBeCloseTo(24, 1)
  expect(600 - maxY).toBeCloseTo(24, 1)
})

test('add-page-numbers draws numbers upright inside the visible area of rotated pages', async ({ page }) => {
  await page.goto('/add-page-numbers')
  await page.setInputFiles('input[type=file]', pdfFile('rot.pdf', await rotatedCroppedPdf()))
  await expect(page.locator('a[download]').first()).toBeVisible({ timeout: 20000 })
  const out = await PDFDocument.load(await downloadBytes(page))

  // [страница, CropBox, ожидаемое направление текста в user space]
  const cases: [number, [number, number, number, number], [number, number]][] = [
    [0, [100, 200, 400, 600], [0, 1]], // /Rotate 90: «вправо» = +y
    [1, [0, 0, 500, 300], [0, -1]], // /Rotate 270: «вправо» = −y
  ]
  for (const [idx, [x0, y0, x1, y1], dir] of cases) {
    const streams = contentStreams(out, idx)
    const tm = streams[streams.length - 1].match(/((?:-?[\d.]+\s+){6})Tm/)
    expect(tm, `page ${idx + 1} has a text matrix`).toBeTruthy()
    const [a, b, , , e, f] = tm![1].trim().split(/\s+/).map(Number)
    expect(a).toBeCloseTo(dir[0], 5)
    expect(b).toBeCloseTo(dir[1], 5)
    expect(e).toBeGreaterThan(x0)
    expect(e).toBeLessThan(x1)
    expect(f).toBeGreaterThan(y0)
    expect(f).toBeLessThan(y1)
  }
})

test('add-page-numbers treats an empty start as 1', async ({ page }) => {
  await page.goto('/add-page-numbers')
  await page.setInputFiles('input[type=file]', pdfFile('doc.pdf', await rotatedCroppedPdf()))
  await expect(page.locator('a[download]').first()).toBeVisible({ timeout: 20000 })
  const input = page.locator('input[type=number]')
  // сначала 5 — чтобы отличить новый результат от исходного (по умолчанию 1)
  await input.fill('5')
  await input.dispatchEvent('change')
  // Helvetica в pdf-lib пишет текст hex-строкой: «5» = <35>, «1» = <31>, «0» = <30>
  await expect.poll(() => firstLabel(page), { timeout: 20000 }).toBe('<35>')
  await input.fill('')
  await input.dispatchEvent('change')
  await expect.poll(() => firstLabel(page), { timeout: 20000 }).toBe('<31>')
})

// Каждый pdf-lib-тул должен прямо сказать про пароль, а не выдать мусор.
for (const slug of ['merge-pdf', 'rotate-pdf', 'add-page-numbers', 'split-pdf', 'delete-pdf-pages', 'sign-pdf', 'pdf-to-jpg', 'compress-pdf']) {
  test(`${slug} reports an encrypted PDF clearly`, async ({ page }) => {
    await page.goto(`/${slug}`)
    await page.setInputFiles('input[type=file]', pdfFile('locked.pdf', await encryptedPdf()))
    await expect(page.locator('p.error')).toContainText(/password-protected/i, { timeout: 30000 })
    await expect(page.locator('a[download]')).toHaveCount(0)
  })
}

// JPEG 200×100 с EXIF Orientation=6 (телефон держали вертикально): у читателя — 100×200.
async function rotatedJpeg(page: Page): Promise<Buffer> {
  const arr = await page.evaluate(async () => {
    const c = document.createElement('canvas')
    c.width = 200
    c.height = 100
    const ctx = c.getContext('2d')!
    ctx.fillStyle = '#c33'
    ctx.fillRect(0, 0, 200, 100)
    const b = await new Promise<Blob>((r) => c.toBlob((x) => r(x!), 'image/jpeg', 0.9))
    return Array.from(new Uint8Array(await b.arrayBuffer()))
  })
  const jpg = Buffer.from(arr)
  // APP1/Exif: big-endian TIFF, один тег 0x0112 = 6
  const tiff = Buffer.from([0x4d, 0x4d, 0, 42, 0, 0, 0, 8, 0, 1, 0x01, 0x12, 0, 3, 0, 0, 0, 1, 0, 6, 0, 0, 0, 0, 0, 0, 0, 0])
  const body = Buffer.concat([Buffer.from('Exif\0\0', 'latin1'), tiff])
  const len = Buffer.alloc(2)
  len.writeUInt16BE(body.length + 2)
  return Buffer.concat([jpg.subarray(0, 2), Buffer.from([0xff, 0xe1]), len, body, jpg.subarray(2)])
}

for (const slug of ['jpg-to-pdf', 'image-to-pdf']) {
  test(`${slug} honours EXIF orientation and uses a sane page size`, async ({ page }) => {
    await page.goto(`/${slug}`)
    const jpg = await rotatedJpeg(page)
    await page.setInputFiles('input[type=file]', { name: 'phone.jpg', mimeType: 'image/jpeg', buffer: jpg })
    await expect(page.locator('a[download]').first()).toBeVisible({ timeout: 20000 })
    const out = await PDFDocument.load(await downloadBytes(page))
    const p = out.getPage(0)
    // по умолчанию A4, портрет — потому что фото вертикальное
    expect(Math.round(p.getWidth())).toBe(595)
    expect(Math.round(p.getHeight())).toBe(842)
    // JPEG вшит как есть (200×100), а поворачивает его матрица
    const s = contentStreams(out, 0)
    const m = ctm(s[s.length - 1])
    expect(Math.abs(m[0])).toBeLessThan(0.01)
    expect(Math.abs(m[1])).toBeGreaterThan(1)

    await page.getByLabel('Page size').selectOption('image')
    // 100×200 px при 96 dpi → 75×150 pt
    await expect.poll(() => firstPageSize(page), { timeout: 20000 }).toEqual([75, 150])
  })
}

// pdf.js-данные раздаются статикой (wasm для JBIG2/JPX, CMap'ы, шрифты).
test('pdf.js assets are served', async ({ request }) => {
  for (const path of ['/pdfjs/wasm/openjpeg.wasm', '/pdfjs/wasm/jbig2.wasm', '/pdfjs/cmaps/UniJIS-UCS2-H.bcmap', '/pdfjs/standard_fonts/FoxitSerif.pfb']) {
    const res = await request.get(path)
    expect(res.status(), path).toBe(200)
    expect((await res.body()).length, path).toBeGreaterThan(100)
  }
})

// Японский текст через предопределённый CMap UniJIS-UCS2-H: без cMapUrl pdf.js
// роняет шрифт и текст пропадает.
async function cjkPdf(): Promise<Buffer> {
  const d = await PDFDocument.create()
  const p = d.addPage([300, 120])
  const ctx = d.context
  const descriptor = ctx.obj({
    Type: 'FontDescriptor', FontName: 'KozMinPr6N-Regular', Flags: 4,
    FontBBox: [0, -120, 1000, 880], ItalicAngle: 0, Ascent: 880, Descent: -120, CapHeight: 700, StemV: 80,
  })
  const cid = ctx.obj({
    Type: 'Font', Subtype: 'CIDFontType0', BaseFont: 'KozMinPr6N-Regular',
    CIDSystemInfo: { Registry: PDFString.of('Adobe'), Ordering: PDFString.of('Japan1'), Supplement: 6 },
    FontDescriptor: ctx.register(descriptor),
  })
  const font = ctx.register(ctx.obj({
    Type: 'Font', Subtype: 'Type0', BaseFont: 'KozMinPr6N-Regular', Encoding: 'UniJIS-UCS2-H',
    DescendantFonts: [ctx.register(cid)],
  }))
  const name = p.node.newFontDictionary('F1', font)
  p.pushOperators(beginText(), setFontAndSize(name, 48), moveText(20, 40), showText(PDFHexString.of('65E5672C8A9E')), endText())
  return Buffer.from(await d.save())
}

test('pdf-to-jpg fetches CMaps for CJK text', async ({ page, context }) => {
  const cmaps: string[] = []
  context.on('response', (r) => {
    if (r.url().includes('/pdfjs/cmaps/')) cmaps.push(`${r.status()} ${r.url()}`)
  })
  await page.goto('/pdf-to-jpg')
  await page.setInputFiles('input[type=file]', pdfFile('jp.pdf', await cjkPdf()))
  await expect(page.locator('a[download]').first()).toBeVisible({ timeout: 30000 })
  await expect(page.locator('p.error')).toHaveCount(0)
  await expect.poll(() => cmaps.some((c) => c.startsWith('200 ') && c.includes('UniJIS-UCS2-H'))).toBe(true)
})

// Файл, брошенный во время обработки, игнорируется (DropZone занят, как и input),
// а текущий прогон доезжает без примеси второго файла.
test('pdf-to-jpg ignores a drop while busy', async ({ page }) => {
  const big = await PDFDocument.create()
  for (let i = 0; i < 8; i++) big.addPage([1200, 1600])
  const small = await PDFDocument.create()
  small.addPage([200, 200])
  await page.goto('/pdf-to-jpg')
  await page.setInputFiles('input[type=file]', pdfFile('big.pdf', Buffer.from(await big.save())))
  const smallBytes = Array.from(await small.save())
  const dt = await page.evaluateHandle((bytes) => {
    const dt = new DataTransfer()
    dt.items.add(new File([new Uint8Array(bytes)], 'small.pdf', { type: 'application/pdf' }))
    return dt
  }, smallBytes)
  await page.dispatchEvent('[data-dropzone]', 'drop', { dataTransfer: dt })
  await expect(page.getByText(/8 pages/)).toBeVisible({ timeout: 30000 })
  await page.waitForTimeout(2000)
  await expect(page.getByText(/8 pages/)).toBeVisible()
  await expect(page.getByText(/^\s*1 page →/)).toHaveCount(0)
})

// pdf.js 6 убрал PDFDocumentProxy.destroy(): вызов падал в консоль на каждой
// конвертации, а документ не освобождался. Закрываем через loadingTask.
test('pdf-to-jpg converts without console errors', async ({ page }) => {
  const errors: string[] = []
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()))
  page.on('pageerror', (e) => errors.push(e.message))
  const doc = await PDFDocument.create()
  doc.addPage([200, 200])
  doc.addPage([200, 200])
  await page.goto('/pdf-to-jpg')
  await page.setInputFiles('input[type=file]', pdfFile('two.pdf', Buffer.from(await doc.save())))
  await expect(page.locator('a[download]').first()).toBeVisible({ timeout: 30000 })
  await page.waitForTimeout(500)
  expect(errors).toEqual([])
})
