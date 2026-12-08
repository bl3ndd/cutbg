import { describe, it, expect } from 'vitest'
import { PDFDocument, PDFHexString, degrees } from 'pdf-lib'
import { createPdfRunGuard, detachPages, loadEditablePdf, pdfErrorMessage, PdfToolError, startNumber } from '../../utils/pdf'
import { capScale, MAX_CANVAS_PIXELS, pdfjsAssetOptions } from '../../utils/pdfjs'
import { frameOf, toUserSpace, visibleFrame } from '../../utils/pdfGeometry'
import { jpegOrientation, layoutImagePage, orientationMatrix, orientedSize } from '../../utils/pdfImage'

// pdf-lib не шифрует, но флаг isEncrypted ставится по /Encrypt в трейлере —
// этого хватает, чтобы проверить отказ.
async function encryptedPdf(): Promise<Uint8Array> {
  const d = await PDFDocument.create()
  d.addPage([200, 200])
  const zeros = PDFHexString.of('00'.repeat(32))
  d.context.trailerInfo.Encrypt = d.context.register(
    d.context.obj({ Filter: 'Standard', V: 1, R: 2, Length: 40, P: -44, O: zeros, U: zeros }),
  )
  return d.save({ useObjectStreams: false })
}

describe('loadEditablePdf', () => {
  it('refuses encrypted PDFs with a readable message', async () => {
    const err = await loadEditablePdf(await encryptedPdf()).catch((e) => e)
    expect(err).toBeInstanceOf(PdfToolError)
    expect(pdfErrorMessage(err, 'fallback')).toMatch(/password-protected/i)
  })
  it('loads normal PDFs', async () => {
    const d = await PDFDocument.create()
    d.addPage([100, 100])
    d.addPage([100, 100])
    expect((await loadEditablePdf(await d.save())).getPageCount()).toBe(2)
  })
  it('keeps internal errors behind the fallback text', () => {
    expect(pdfErrorMessage(new Error('Failed to parse xref'), 'fallback')).toBe('fallback')
  })
  it('translates by key when given t, and names the file from a batch', async () => {
    const err = await loadEditablePdf(await encryptedPdf()).catch((e) => e)
    const t = (k: string, p?: Record<string, unknown>) => `[${k}${p ? ' ' + JSON.stringify(p) : ''}]`
    expect(err.key).toBe('ui.pdf.errors.encrypted')
    expect(pdfErrorMessage(err, 'fallback', t)).toBe('[ui.pdf.errors.encrypted]')
    const named = (err as PdfToolError).inFile('a.pdf')
    expect(named.message).toMatch(/^“a\.pdf”: This PDF is password-protected/)
    expect(pdfErrorMessage(named, 'fallback', t)).toBe('[ui.pdf.errors.inFile {"name":"a.pdf","msg":"[ui.pdf.errors.encrypted]"}]')
  })
  it('withoutFile drops the file name, keeps the reason', async () => {
    const err = await loadEditablePdf(await encryptedPdf()).catch((e) => e)
    const t = (k: string, p?: Record<string, unknown>) => `[${k}${p ? ' ' + JSON.stringify(p) : ''}]`
    const bare = (err as PdfToolError).inFile('passport_ivanov.pdf').withoutFile()
    expect(bare.translate(t)).toBe('[ui.pdf.errors.encrypted]')
    expect(bare.message).not.toContain('ivanov')
  })
})

describe('createPdfRunGuard', () => {
  it('only the latest run is current', () => {
    const g = createPdfRunGuard()
    const a = g.start()
    expect(a()).toBe(true)
    const b = g.start()
    expect(a()).toBe(false)
    expect(b()).toBe(true)
  })
})

describe('startNumber', () => {
  it('treats empty / invalid as 1', () => {
    expect(startNumber('')).toBe(1)
    expect(startNumber(Number.NaN)).toBe(1)
    expect(startNumber(-3)).toBe(1)
    expect(startNumber(2.5)).toBe(1)
    expect(startNumber(undefined)).toBe(1)
  })
  it('keeps valid numbers, including 0', () => {
    expect(startNumber(0)).toBe(0)
    expect(startNumber(7)).toBe(7)
  })
})

describe('capScale', () => {
  it('leaves normal pages alone', () => {
    expect(capScale(595, 842, 2)).toBe(2)
  })
  it('caps the canvas area for huge pages', () => {
    // A0 при scale 3 — ~93 МП, больше лимита iOS
    const s = capScale(2384, 3370, 3)
    expect(s).toBeLessThan(3)
    expect(Math.floor(2384 * s) * Math.floor(3370 * s)).toBeLessThanOrEqual(MAX_CANVAS_PIXELS)
  })
  it('caps a very long side', () => {
    const s = capScale(200, 20000, 2)
    expect(20000 * s).toBeLessThanOrEqual(16384)
  })
})

describe('pdfjsAssetOptions', () => {
  it('gives absolute URLs with trailing slashes (pdf.js requires them)', () => {
    const o = pdfjsAssetOptions('https://www.cutbg.org/es/pdf-to-jpg')
    expect(o.wasmUrl).toBe('https://www.cutbg.org/pdfjs/wasm/')
    expect(o.cMapUrl).toBe('https://www.cutbg.org/pdfjs/cmaps/')
    expect(o.standardFontDataUrl).toBe('https://www.cutbg.org/pdfjs/standard_fonts/')
    expect(o.iccUrl).toBe('https://www.cutbg.org/pdfjs/iccs/')
  })
})

describe('visible frame → user space', () => {
  const box = { x: 50, y: 100, width: 400, height: 600 }
  // видимый левый-нижний угол и правый-верхний для каждого поворота
  it.each([
    [0, { x: 50, y: 100 }, { x: 450, y: 700 }],
    [90, { x: 450, y: 100 }, { x: 50, y: 700 }],
    [180, { x: 450, y: 700 }, { x: 50, y: 100 }],
    [270, { x: 50, y: 700 }, { x: 450, y: 100 }],
  ])('rotation %i maps visible corners onto the crop box corners', (r, bl, tr) => {
    const f = frameOf(box, r)
    expect(f.width).toBe(r % 180 ? 600 : 400)
    expect(toUserSpace(f, 0, 0)).toEqual(bl)
    expect(toUserSpace(f, f.width, f.height)).toEqual(tr)
  })
  it('normalizes odd rotation values', () => {
    expect(frameOf(box, -90).rotation).toBe(270)
    expect(frameOf(box, 450).rotation).toBe(90)
  })
  it('reads CropBox and inherited /Rotate from a real page', async () => {
    const d = await PDFDocument.create()
    const p = d.addPage([600, 800])
    p.setCropBox(100, 200, 300, 400)
    p.setRotation(degrees(90))
    const f = visibleFrame(p)
    expect(f.box).toEqual({ x: 100, y: 200, width: 300, height: 400 })
    expect(f.rotation).toBe(90)
    expect([f.width, f.height]).toEqual([400, 300])
  })
  it('falls back to MediaBox when CropBox lies outside it', async () => {
    const d = await PDFDocument.create()
    const p = d.addPage([200, 200])
    p.setCropBox(500, 500, 100, 100)
    expect(visibleFrame(p).box).toEqual({ x: 0, y: 0, width: 200, height: 200 })
  })
})

// Минимальный JPEG-заголовок: SOI + APP1/Exif с одним тегом Orientation.
function jpegWithOrientation(o: number, littleEndian = false): Uint8Array {
  const tiff = new Uint8Array(8 + 2 + 12 + 4)
  const v = new DataView(tiff.buffer)
  v.setUint16(0, littleEndian ? 0x4949 : 0x4d4d)
  v.setUint16(2, 42, littleEndian)
  v.setUint32(4, 8, littleEndian)
  v.setUint16(8, 1, littleEndian)
  v.setUint16(10, 0x0112, littleEndian)
  v.setUint16(12, 3, littleEndian) // SHORT
  v.setUint32(14, 1, littleEndian)
  v.setUint16(18, o, littleEndian)
  const app1 = new Uint8Array(4 + 6 + tiff.length)
  const a = new DataView(app1.buffer)
  a.setUint16(0, 0xffe1)
  a.setUint16(2, app1.length - 2)
  app1.set([0x45, 0x78, 0x69, 0x66, 0, 0], 4)
  app1.set(tiff, 10)
  return new Uint8Array([0xff, 0xd8, ...app1, 0xff, 0xda, 0, 2, 0xff, 0xd9])
}

describe('jpegOrientation', () => {
  it('reads big- and little-endian EXIF', () => {
    expect(jpegOrientation(jpegWithOrientation(6))).toBe(6)
    expect(jpegOrientation(jpegWithOrientation(8, true))).toBe(8)
  })
  it('defaults to 1 without EXIF or for non-JPEG', () => {
    expect(jpegOrientation(new Uint8Array([0xff, 0xd8, 0xff, 0xda, 0, 2]))).toBe(1)
    expect(jpegOrientation(new Uint8Array([0x89, 0x50, 0x4e, 0x47]))).toBe(1)
    expect(jpegOrientation(jpegWithOrientation(42))).toBe(1)
  })
})

describe('orientationMatrix', () => {
  const apply = (m: readonly number[], u: number, v: number) => [m[0] * u + m[2] * v + m[4], m[1] * u + m[3] * v + m[5]]
  it('fills the target box for every orientation', () => {
    for (let o = 1; o <= 8; o++) {
      const m = orientationMatrix(o, 10, 20, 100, 50)
      const pts = [apply(m, 0, 0), apply(m, 1, 0), apply(m, 0, 1), apply(m, 1, 1)]
      expect(Math.min(...pts.map((p) => p[0]))).toBeCloseTo(10)
      expect(Math.max(...pts.map((p) => p[0]))).toBeCloseTo(110)
      expect(Math.min(...pts.map((p) => p[1]))).toBeCloseTo(20)
      expect(Math.max(...pts.map((p) => p[1]))).toBeCloseTo(70)
    }
  })
  it('orientation 6 (phone held upright) puts the stored top-left at the visible top-right', () => {
    // левый-верхний угол исходника — (u=0, v=1)
    expect(apply(orientationMatrix(6, 0, 0, 100, 200), 0, 1)).toEqual([100, 200])
    expect(apply(orientationMatrix(8, 0, 0, 100, 200), 0, 1)).toEqual([0, 0])
    expect(apply(orientationMatrix(3, 0, 0, 100, 200), 0, 1)).toEqual([100, 0])
  })
  it('swaps dimensions for 90° orientations', () => {
    expect(orientedSize(4000, 3000, 6)).toEqual({ width: 3000, height: 4000 })
    expect(orientedSize(4000, 3000, 3)).toEqual({ width: 4000, height: 3000 })
  })
})

describe('layoutImagePage', () => {
  it('fits a portrait photo onto A4 with margins, centered', () => {
    const l = layoutImagePage(3000, 4000, 'a4')
    expect(l.page).toEqual([595.28, 841.89])
    expect(l.width).toBeLessThanOrEqual(595.28 - 72 + 1e-9)
    expect(l.height).toBeLessThanOrEqual(841.89 - 72 + 1e-9)
    expect(l.width / l.height).toBeCloseTo(0.75)
    expect(l.x + l.width / 2).toBeCloseTo(595.28 / 2)
  })
  it('turns the page landscape for a landscape image', () => {
    const l = layoutImagePage(4000, 3000, 'letter')
    expect(l.page).toEqual([792, 612])
  })
  it('"same as image" sizes the page at 96 dpi instead of 1 px = 1 pt', () => {
    expect(layoutImagePage(4000, 3000, 'image').page).toEqual([3000, 2250])
  })
})

describe('detachPages', () => {
  // Ссылка с оставленной страницы на удалённую тянула удалённую страницу (с текстом) в результат.
  async function build() {
    const { PDFDocument, PDFName, StandardFonts } = await import('pdf-lib')
    const doc = await PDFDocument.create()
    const font = await doc.embedFont(StandardFonts.Helvetica)
    const [p1, , p3] = [doc.addPage(), doc.addPage(), doc.addPage()]
    p3.drawText('SECRET', { x: 50, y: 50, font })
    const ctx = doc.context
    const link = ctx.register(ctx.obj({ Type: 'Annot', Subtype: 'Link', Rect: [0, 0, 10, 10], Dest: [p3.ref, 'Fit'] }))
    const field = ctx.register(ctx.obj({ FT: 'Tx', T: 'f' }))
    const w1 = ctx.register(ctx.obj({ Type: 'Annot', Subtype: 'Widget', Rect: [0, 0, 10, 10], Parent: field, P: p1.ref }))
    const w3 = ctx.register(ctx.obj({ Type: 'Annot', Subtype: 'Widget', Rect: [0, 0, 10, 10], Parent: field, P: p3.ref }))
    ctx.lookup(field).set(PDFName.of('Kids'), ctx.obj([w1, w3]))
    p1.node.set(PDFName.of('Annots'), ctx.obj([link, w1]))
    p3.node.set(PDFName.of('Annots'), ctx.obj([w3]))
    return PDFDocument.load(await doc.save())
  }
  async function pagesInOutput(detach: boolean) {
    const { PDFDocument, PDFName, PDFDict } = await import('pdf-lib')
    const src = await build()
    if (detach) await detachPages(src)
    const out = await PDFDocument.create()
    ;(await out.copyPages(src, [0])).forEach((p) => out.addPage(p))
    const back = await PDFDocument.load(await out.save())
    return back.context.enumerateIndirectObjects().filter(([, o]) => o instanceof PDFDict && o.get(PDFName.of('Type')) === PDFName.of('Page')).length
  }
  it('reproduces the leak without it', async () => {
    expect(await pagesInOutput(false)).toBeGreaterThan(1)
  })
  it('keeps only the chosen page objects with it', async () => {
    expect(await pagesInOutput(true)).toBe(1)
  })
})
