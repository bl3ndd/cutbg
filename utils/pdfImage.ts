import type { PDFDocument } from 'pdf-lib'
import { MAX_CANVAS_PIXELS } from './pdfjs'
import { PdfToolError } from './pdf'

// EXIF Orientation (тег 0x0112) из JPEG; 1 — «как есть» или тега нет.
export function jpegOrientation(bytes: Uint8Array): number {
  const v = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength)
  if (v.byteLength < 4 || v.getUint16(0) !== 0xffd8) return 1
  let off = 2
  while (off + 4 <= v.byteLength) {
    const marker = v.getUint16(off)
    if ((marker & 0xff00) !== 0xff00) return 1
    // SOS/EOI — дальше сжатые данные, EXIF уже не встретится
    if (marker === 0xffda || marker === 0xffd9) return 1
    const len = v.getUint16(off + 2)
    if (marker === 0xffe1 && off + 10 <= v.byteLength && v.getUint32(off + 4) === 0x45786966 /* Exif */) {
      const tiff = off + 10
      if (tiff + 8 > v.byteLength) return 1
      const le = v.getUint16(tiff) === 0x4949
      const ifd = tiff + v.getUint32(tiff + 4, le)
      if (ifd + 2 > v.byteLength) return 1
      const n = v.getUint16(ifd, le)
      for (let i = 0; i < n; i++) {
        const e = ifd + 2 + i * 12
        if (e + 12 > v.byteLength) return 1
        if (v.getUint16(e, le) === 0x0112) {
          const o = v.getUint16(e + 8, le)
          return o >= 1 && o <= 8 ? o : 1
        }
      }
      return 1
    }
    off += 2 + len
  }
  return 1
}

// Ориентации 5–8 — поворот на 90°: на странице ширина и высота меняются местами.
export function orientedSize(w: number, h: number, orientation: number) {
  return orientation >= 5 ? { width: h, height: w } : { width: w, height: h }
}

// Матрица cm, которая кладёт единичный квадрат картинки (как она лежит в файле)
// в прямоугольник x,y,w,h уже повёрнутой/отражённой по EXIF. Без перекодирования:
// JPEG встраивается байт в байт, поворот делает сама страница.
// s,t — координаты в целевом прямоугольнике (0..1, y вверх) через u,v исходника.
const ORIENT: Record<number, [number, number, number, number, number, number]> = {
  //  s = au·u + av·v + a0,  t = bu·u + bv·v + b0
  1: [1, 0, 0, 0, 1, 0],
  2: [-1, 0, 1, 0, 1, 0], // зеркало по горизонтали
  3: [-1, 0, 1, 0, -1, 1], // 180°
  4: [1, 0, 0, 0, -1, 1], // зеркало по вертикали
  5: [0, -1, 1, -1, 0, 1], // транспонирование
  6: [0, 1, 0, -1, 0, 1], // 90° по часовой
  7: [0, 1, 0, 1, 0, 0], // транспонирование + 180°
  8: [0, -1, 1, 1, 0, 0], // 90° против часовой
}
export function orientationMatrix(orientation: number, x: number, y: number, w: number, h: number) {
  const [au, av, a0, bu, bv, b0] = ORIENT[orientation] ?? ORIENT[1]
  return [w * au, h * bu, w * av, h * bv, x + w * a0, y + h * b0] as const
}

export type PageSize = 'a4' | 'letter' | 'image'

const PAPER: Record<'a4' | 'letter', [number, number]> = {
  a4: [595.28, 841.89],
  letter: [612, 792],
}
const MARGIN = 36 // 0.5″ — поля как у печати «по размеру страницы»

// Размер страницы и место картинки на ней (в поинтах).
// 'image' — страница по картинке при 96 dpi (px·0.75), а не px = pt: иначе фото
// с телефона давало страницу в полтора метра. A4/Letter — ориентация по картинке,
// вписываем в поля с сохранением пропорций и центрируем.
export function layoutImagePage(imgW: number, imgH: number, size: PageSize) {
  if (size === 'image') {
    const w = imgW * 0.75
    const h = imgH * 0.75
    return { page: [w, h] as [number, number], x: 0, y: 0, width: w, height: h }
  }
  const [a, b] = PAPER[size]
  const [pw, ph] = imgW > imgH ? [b, a] : [a, b]
  const k = Math.min((pw - 2 * MARGIN) / imgW, (ph - 2 * MARGIN) / imgH)
  const width = imgW * k
  const height = imgH * k
  return { page: [pw, ph] as [number, number], x: (pw - width) / 2, y: (ph - height) / 2, width, height }
}

// Прочие форматы (WebP, GIF, BMP…) pdf-lib не встраивает — перегоняем в PNG через canvas.
async function toPng(f: Blob): Promise<Uint8Array> {
  const bmp = await createImageBitmap(f)
  // кадр больше лимита canvas на iOS — лучше уменьшить, чем упасть
  const k = Math.min(1, Math.sqrt(MAX_CANVAS_PIXELS / (bmp.width * bmp.height)) * 0.999)
  const c = document.createElement('canvas')
  c.width = Math.max(1, Math.floor(bmp.width * k))
  c.height = Math.max(1, Math.floor(bmp.height * k))
  try {
    c.getContext('2d')!.drawImage(bmp, 0, 0, c.width, c.height)
    bmp.close()
    const out = await new Promise<Blob | null>((r) => c.toBlob(r, 'image/png'))
    if (!out) throw new PdfToolError('This image is too large to convert on this device.', 'ui.pdf.errors.imageTooLarge')
    return new Uint8Array(await out.arrayBuffer())
  } finally {
    c.width = c.height = 0
  }
}

// Одна картинка → одна страница. JPEG встраивается как есть, а EXIF-поворот
// (фото с телефона) применяется матрицей: раньше embedJpg клал сырые пиксели,
// и снимок лежал на боку.
export async function addImagePage(pdf: PDFDocument, f: File, size: PageSize) {
  const { pushGraphicsState, popGraphicsState, concatTransformationMatrix, drawObject } = await import('pdf-lib')
  let orientation = 1
  let img
  if (f.type === 'image/png') img = await pdf.embedPng(new Uint8Array(await f.arrayBuffer()))
  else if (f.type === 'image/jpeg') {
    const bytes = new Uint8Array(await f.arrayBuffer())
    orientation = jpegOrientation(bytes)
    img = await pdf.embedJpg(bytes)
  } else img = await pdf.embedPng(await toPng(f))
  const shown = orientedSize(img.width, img.height, orientation)
  const l = layoutImagePage(shown.width, shown.height, size)
  const page = pdf.addPage(l.page)
  const name = page.node.newXObject('Image', img.ref)
  page.pushOperators(
    pushGraphicsState(),
    concatTransformationMatrix(...orientationMatrix(orientation, l.x, l.y, l.width, l.height)),
    drawObject(name),
    popGraphicsState(),
  )
}
