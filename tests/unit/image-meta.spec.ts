import { describe, it, expect } from 'vitest'
import { hasEmbeddedMetadata, metaTagCount, metaTags } from '../../utils/image-meta'

describe('metaTagCount', () => {
  // баг: после очистки JFIF/IHDR-поля оставались, и «Verified: 0 tags» не показывалось
  it('ignores structural JFIF / PNG IHDR fields', () => {
    expect(metaTagCount({ jfif: { JFIFVersion: 257, ResolutionUnit: 1, XResolution: 1, YResolution: 1 } })).toBe(0)
    expect(
      metaTagCount({
        ihdr: { ImageWidth: 10, ImageHeight: 10, BitDepth: 8, ColorType: 'RGBA', Compression: 'Deflate', Filter: 'Adaptive', Interlace: 'Noninterlaced' },
      }),
    ).toBe(0)
    expect(metaTagCount(null)).toBe(0)
  })
  it('counts EXIF / GPS / IPTC / XMP and PNG text chunks', () => {
    const segs = {
      ifd0: { Make: 'Apple', Model: 'iPhone 15' },
      exif: { DateTimeOriginal: '2024:01:01', FNumber: 1.8 },
      gps: { GPSLatitude: [1, 2, 3], GPSLongitude: [4, 5, 6], latitude: 1.03, longitude: 4.09 },
      ihdr: { ImageWidth: 10, Software: 'Photoshop' },
      xmp: 'raw xmp string',
    }
    expect(metaTagCount(segs)).toBe(8)
    expect(metaTags(segs).latitude).toBe(1.03)
  })
  it('keeps only identifying ICC fields', () => {
    expect(metaTagCount({ icc: { ProfileDescription: 'sRGB', ColorSpaceData: 'RGB', DeviceManufacturer: 'APPL' } })).toBe(1)
  })
})

describe('hasEmbeddedMetadata', () => {
  const seg = (marker: number, payload: number[]) => [0xff, marker, (payload.length + 2) >> 8, (payload.length + 2) & 255, ...payload]
  const jpeg = (...segs: number[][]) => new Uint8Array([0xff, 0xd8, ...segs.flat(), 0xff, 0xda, 0, 2, 1, 2, 3, 0xff, 0xd9])
  const ascii = (s: string) => [...s].map((c) => c.charCodeAt(0))
  const chunk = (type: string, data: number[] = []) => [0, 0, (data.length >> 8) & 255, data.length & 255, ...ascii(type), ...data, 0, 0, 0, 0]
  const png = (...chunks: number[][]) => new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, ...chunks.flat()])
  const riff = (type: string, data: number[]) => [...ascii(type), data.length & 255, data.length >> 8, 0, 0, ...data, ...(data.length & 1 ? [0] : [])]
  const webp = (...chunks: number[][]) => new Uint8Array([...ascii('RIFF'), 0, 0, 0, 0, ...ascii('WEBP'), ...chunks.flat()])

  it('JPEG: plain JFIF + ICC is clean, EXIF / XMP (APP1), IPTC (APP13) and comments are not', () => {
    const jfif = seg(0xe0, ascii('JFIF\0'))
    const icc = seg(0xe2, ascii('ICC_PROFILE\0'))
    expect(hasEmbeddedMetadata(jpeg(jfif, icc))).toBe(false)
    expect(hasEmbeddedMetadata(jpeg(jfif, seg(0xe1, ascii('Exif\0\0MM'))))).toBe(true)
    expect(hasEmbeddedMetadata(jpeg(seg(0xed, ascii('Photoshop 3.0'))))).toBe(true)
    expect(hasEmbeddedMetadata(jpeg(seg(0xfe, ascii('shot on my phone'))))).toBe(true)
  })
  it('JPEG: does not read past the start of scan', () => {
    // bytes that look like an APP1 marker inside entropy-coded data are not metadata
    const b = jpeg(seg(0xe0, ascii('JFIF\0')))
    const withFake = new Uint8Array([...b.slice(0, -2), 0xff, 0xe1, 0, 4, 0, 0, 0xff, 0xd9])
    expect(hasEmbeddedMetadata(withFake)).toBe(false)
  })
  it('PNG: text and eXIf chunks count, plain image chunks do not', () => {
    expect(hasEmbeddedMetadata(png(chunk('IHDR', new Array(13).fill(0)), chunk('IDAT', [1, 2]), chunk('IEND')))).toBe(false)
    expect(hasEmbeddedMetadata(png(chunk('IHDR', new Array(13).fill(0)), chunk('tEXt', ascii('Author\0me')), chunk('IEND')))).toBe(true)
    expect(hasEmbeddedMetadata(png(chunk('IHDR', new Array(13).fill(0)), chunk('IDAT', [1]), chunk('eXIf', [1, 2]), chunk('IEND')))).toBe(true)
  })
  it('WebP: EXIF / XMP chunks count', () => {
    expect(hasEmbeddedMetadata(webp(riff('VP8 ', [1, 2, 3])))).toBe(false)
    expect(hasEmbeddedMetadata(webp(riff('VP8X', new Array(10).fill(0)), riff('VP8 ', [1, 2, 3]), riff('EXIF', [1, 2])))).toBe(true)
    expect(hasEmbeddedMetadata(webp(riff('VP8X', new Array(10).fill(0)), riff('XMP ', [1])))).toBe(true)
  })
  it('unknown or truncated input reports no metadata', () => {
    expect(hasEmbeddedMetadata(new Uint8Array([]))).toBe(false)
    expect(hasEmbeddedMetadata(new Uint8Array([0xff, 0xd8, 0xff]))).toBe(false)
  })
})
