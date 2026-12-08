import { describe, it, expect } from 'vitest'
import {
  fmtSize,
  containDims,
  ratioHeight,
  ratioWidth,
  savedPercent,
  MAX_CANVAS_AREA,
  fitArea,
  extForMime,
  outFileName,
  pickOutputType,
  uniqueName,
  ratioBox,
  fitRatioRect,
} from '../../utils/image'

describe('fmtSize', () => {
  it('formats B / KB / MB', () => {
    expect(fmtSize(512)).toBe('512 B')
    expect(fmtSize(2048)).toBe('2 KB')
    expect(fmtSize(5 * 1024 * 1024)).toBe('5.00 MB')
  })
})

describe('containDims', () => {
  it('fits into a square keeping aspect ratio', () => {
    expect(containDims(200, 100, 32, 32)).toEqual({ w: 32, h: 16 })
    expect(containDims(100, 200, 32, 32)).toEqual({ w: 16, h: 32 })
  })
  it('upscales small logos to fill (favicon)', () => {
    expect(containDims(10, 10, 512, 512)).toEqual({ w: 512, h: 512 })
  })
  it('handles zero dimensions safely', () => {
    expect(containDims(0, 0, 32, 32)).toEqual({ w: 0, h: 0 })
  })
})

describe('ratio helpers', () => {
  it('ratioHeight keeps aspect', () => {
    expect(ratioHeight(200, 100, 100)).toBe(50)
  })
  it('ratioWidth keeps aspect', () => {
    expect(ratioWidth(200, 100, 50)).toBe(100)
  })
  it('never returns below 1', () => {
    expect(ratioHeight(1000, 1, 10)).toBe(1)
  })
})

describe('savedPercent', () => {
  it('computes a non-negative saving', () => {
    expect(savedPercent(1000, 700)).toBe(30)
    expect(savedPercent(1000, 1200)).toBe(0)
    expect(savedPercent(0, 100)).toBe(0)
  })
})

describe('fitArea', () => {
  it('leaves images under the canvas limit alone', () => {
    expect(fitArea(4000, 3000)).toEqual({ w: 4000, h: 3000, scaled: false })
  })
  // 48 МП с айфона: iOS не нарисует canvas больше 16.7 МП
  it('shrinks oversize images under the limit keeping aspect', () => {
    const r = fitArea(8064, 6048)
    expect(r.scaled).toBe(true)
    expect(r.w * r.h).toBeLessThanOrEqual(MAX_CANVAS_AREA)
    expect(r.w / r.h).toBeCloseTo(8064 / 6048, 2)
  })
})

describe('output naming', () => {
  it('maps blob types to extensions, unknown → png (canvas fallback)', () => {
    expect(extForMime('image/jpeg')).toBe('jpg')
    expect(extForMime('image/webp')).toBe('webp')
    expect(extForMime('image/x-whatever')).toBe('png')
  })
  it('builds the download name from the real output type', () => {
    expect(outFileName('IMG_1.HEIC', '-rotated', 'image/jpeg')).toBe('IMG_1-rotated.jpg')
    expect(outFileName('logo.webp', '-cropped', 'image/png')).toBe('logo-cropped.png')
    expect(outFileName('', '-x', 'image/png')).toBe('image-x.png')
  })
})

describe('pickOutputType', () => {
  it('keeps webp only when the browser can encode it', () => {
    expect(pickOutputType('image/webp', { webp: true, alpha: true })).toBe('image/webp')
    expect(pickOutputType('image/webp', { webp: false, alpha: true })).toBe('image/png')
    expect(pickOutputType('image/webp', { webp: false, alpha: false })).toBe('image/jpeg')
  })
  it('uses png for png/gif/svg and anything transparent, jpeg otherwise', () => {
    expect(pickOutputType('image/png', { webp: true, alpha: false })).toBe('image/png')
    expect(pickOutputType('image/gif', { webp: true, alpha: false })).toBe('image/png')
    expect(pickOutputType('image/svg+xml', { webp: true, alpha: false })).toBe('image/png')
    expect(pickOutputType('image/avif', { webp: true, alpha: true })).toBe('image/png')
    expect(pickOutputType('image/jpeg', { webp: true, alpha: false })).toBe('image/jpeg')
    expect(pickOutputType('image/heic', { webp: true, alpha: false })).toBe('image/jpeg')
  })
})

describe('uniqueName', () => {
  it('dedupes names case-insensitively', () => {
    const used = new Set<string>()
    expect(uniqueName('a.jpg', used)).toBe('a.jpg')
    expect(uniqueName('a.jpg', used)).toBe('a (2).jpg')
    expect(uniqueName('A.jpg', used)).toBe('A (3).jpg')
    expect(uniqueName('b', used)).toBe('b')
    expect(uniqueName('b', used)).toBe('b (2)')
  })
})

describe('crop ratio', () => {
  // баг: 1:1 на 4000×3000 при ширине 80% давал 3200×3000
  it('fitRatioRect keeps the ratio when the height is the limit', () => {
    const r = fitRatioRect(400, 300, 3200, 1, 4000, 3000)
    expect(r.w).toBe(3000)
    expect(r.h).toBe(3000)
    expect(r.y).toBe(0)
    expect(r.x + r.w).toBeLessThanOrEqual(4000)
  })
  it('fitRatioRect keeps the requested width when it fits', () => {
    const r = fitRatioRect(100, 100, 1600, 16 / 9, 4000, 3000)
    expect(r).toEqual({ x: 100, y: 100, w: 1600, h: 900 })
  })
  it('ratioBox caps by both the right and bottom edges', () => {
    const b = ratioBox(400, 2000, 3000, 1, 4000, 3000)
    expect(b.w).toBe(1000)
    expect(b.h).toBe(1000)
    const c = ratioBox(3000, 0, 3000, 4 / 3, 4000, 3000)
    expect(c.w).toBe(1000)
    expect(c.h).toBeCloseTo(750)
  })
})
