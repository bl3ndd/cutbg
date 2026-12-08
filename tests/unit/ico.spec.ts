import { describe, it, expect } from 'vitest'
import { encodeIco } from '../../utils/ico'

describe('encodeIco', () => {
  it('writes a valid ICO header and directory', () => {
    const png = new Uint8Array([1, 2, 3, 4])
    const ico = encodeIco([
      { size: 16, png },
      { size: 32, png },
    ])
    // Magic: reserved=0, type=1 (icon), count=2 — little-endian
    expect([ico[0], ico[1]]).toEqual([0, 0])
    expect([ico[2], ico[3]]).toEqual([1, 0])
    expect([ico[4], ico[5]]).toEqual([2, 0])
    // Total = 6-byte header + 2×16 directory + 2×4 image data
    expect(ico.length).toBe(6 + 2 * 16 + 2 * 4)
    // First entry width byte = 16
    expect(ico[6]).toBe(16)
  })

  it('encodes size 256 as 0 in the directory', () => {
    const ico = encodeIco([{ size: 256, png: new Uint8Array([9]) }])
    expect(ico[6]).toBe(0) // width
    expect(ico[7]).toBe(0) // height
  })
})
