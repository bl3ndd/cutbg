// Пакует PNG-буферы в один .ico (PNG-in-ICO — поддерживается Windows Vista+ и всеми
// современными браузерами). Каждый вход — {size, png-байты}.
export function encodeIco(images: { size: number; png: Uint8Array }[]): Uint8Array {
  const count = images.length
  const header = new Uint8Array(6 + count * 16)
  const dv = new DataView(header.buffer)
  dv.setUint16(0, 0, true) // reserved
  dv.setUint16(2, 1, true) // type: icon
  dv.setUint16(4, count, true)

  let offset = 6 + count * 16
  images.forEach((img, i) => {
    const e = 6 + i * 16
    header[e] = img.size >= 256 ? 0 : img.size // width (0 = 256)
    header[e + 1] = img.size >= 256 ? 0 : img.size // height
    header[e + 2] = 0 // color palette
    header[e + 3] = 0 // reserved
    dv.setUint16(e + 4, 1, true) // color planes
    dv.setUint16(e + 6, 32, true) // bits per pixel
    dv.setUint32(e + 8, img.png.length, true) // image size
    dv.setUint32(e + 12, offset, true) // offset
    offset += img.png.length
  })

  const parts = [header, ...images.map((img) => img.png)]
  const total = parts.reduce((n, a) => n + a.length, 0)
  const out = new Uint8Array(total)
  let p = 0
  for (const a of parts) {
    out.set(a, p)
    p += a.length
  }
  return out
}
