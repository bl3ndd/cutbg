import zlib from 'node:zlib'

// Генерит валидный PNG-градиент нужного размера — без внешних зависимостей,
// чтобы E2E не тащил бинарные фикстуры в репу.
export function makePng(size = 128): Buffer {
  const w = size
  const h = size
  const raw = Buffer.alloc((w * 4 + 1) * h)
  for (let y = 0; y < h; y++) {
    const row = y * (w * 4 + 1)
    raw[row] = 0 // filter: none
    for (let x = 0; x < w; x++) {
      const i = row + 1 + x * 4
      raw[i] = (x * 2) % 256
      raw[i + 1] = (y * 2) % 256
      raw[i + 2] = 128
      raw[i + 3] = 255
    }
  }
  const idat = zlib.deflateSync(raw)

  const ihdrData = Buffer.alloc(13)
  ihdrData.writeUInt32BE(w, 0)
  ihdrData.writeUInt32BE(h, 4)
  ihdrData[8] = 8 // bit depth
  ihdrData[9] = 6 // color type RGBA
  ihdrData[10] = 0
  ihdrData[11] = 0
  ihdrData[12] = 0

  return Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    chunk('IHDR', ihdrData),
    chunk('IDAT', idat),
    chunk('IEND', Buffer.alloc(0)),
  ])
}

// Шумный PNG (детерминированный LCG) — плохо сжимается deflate'ом, поэтому
// файл крупный; JPEG-растеризация его заметно ужимает. Для e2e compress-pdf.
export function makeNoisyPng(size = 700): Buffer {
  const w = size
  const h = size
  const raw = Buffer.alloc((w * 4 + 1) * h)
  let s = 0x9e3779b9 | 0
  const rnd = () => {
    s ^= s << 13
    s ^= s >>> 17
    s ^= s << 5
    return (s >>> 0) & 0xff
  }
  for (let y = 0; y < h; y++) {
    const row = y * (w * 4 + 1)
    raw[row] = 0
    for (let x = 0; x < w; x++) {
      const i = row + 1 + x * 4
      raw[i] = rnd()
      raw[i + 1] = rnd()
      raw[i + 2] = rnd()
      raw[i + 3] = 255
    }
  }
  const idat = zlib.deflateSync(raw)
  const ihdrData = Buffer.alloc(13)
  ihdrData.writeUInt32BE(w, 0)
  ihdrData.writeUInt32BE(h, 4)
  ihdrData[8] = 8
  ihdrData[9] = 6
  return Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    chunk('IHDR', ihdrData),
    chunk('IDAT', idat),
    chunk('IEND', Buffer.alloc(0)),
  ])
}

function chunk(type: string, data: Buffer): Buffer {
  const typeBuf = Buffer.from(type, 'ascii')
  const len = Buffer.alloc(4)
  len.writeUInt32BE(data.length, 0)
  const crc = Buffer.alloc(4)
  crc.writeUInt32BE(crc32(Buffer.concat([typeBuf, data])), 0)
  return Buffer.concat([len, typeBuf, data, crc])
}

function crc32(buf: Buffer): number {
  let c = ~0
  for (let i = 0; i < buf.length; i++) {
    c ^= buf[i]
    for (let k = 0; k < 8; k++) c = (c >>> 1) ^ (0xedb88320 & -(c & 1))
  }
  return (~c) >>> 0
}

// Минимальный EXIF вручную (big-endian TIFF): IFD0 с Make/Model + GPS IFD с координатами.
// Готовой фикстуры с GPS в репе нет, а с телефона её не положить — там реальное место.
export function exifApp1(): Buffer {
  const b: number[] = []
  const u16 = (v: number) => b.push(v >> 8, v & 255)
  const u32 = (v: number) => b.push(v >>> 24, (v >> 16) & 255, (v >> 8) & 255, v & 255)
  const ascii = (s: string) => [...Buffer.from(s + '\0')]
  const make = ascii('Apple'), model = ascii('iPhone 15 Pro')
  const gpsIfd = 50 + make.length + model.length
  b.push(0x4d, 0x4d); u16(42); u32(8)
  u16(3)
  u16(0x010f); u16(2); u32(make.length); u32(50)
  u16(0x0110); u16(2); u32(model.length); u32(50 + make.length)
  u16(0x8825); u16(4); u32(1); u32(gpsIfd)
  u32(0)
  b.push(...make, ...model)
  const rat = gpsIfd + 54
  u16(4)
  u16(1); u16(2); u32(2); b.push(0x4e, 0, 0, 0)
  u16(2); u16(5); u32(3); u32(rat)
  u16(3); u16(2); u32(2); b.push(0x45, 0, 0, 0)
  u16(4); u16(5); u32(3); u32(rat + 24)
  u32(0)
  for (const [n, d] of [[55, 1], [45, 1], [0, 1], [37, 1], [37, 1], [0, 1]]) { u32(n); u32(d) }
  const tiff = Buffer.from(b), hdr = Buffer.from('Exif\0\0', 'binary')
  const len = 2 + hdr.length + tiff.length
  return Buffer.concat([Buffer.from([0xff, 0xe1, len >> 8, len & 255]), hdr, tiff])
}
