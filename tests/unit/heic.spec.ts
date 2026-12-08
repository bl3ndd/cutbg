import { describe, it, expect } from 'vitest'
import { isHeic } from '../../utils/heic'

const file = (name: string, type = '') => new File([new Uint8Array(1)], name, { type })

describe('isHeic', () => {
  it('detects by mime type', () => {
    expect(isHeic(file('photo', 'image/heic'))).toBe(true)
    expect(isHeic(file('photo', 'image/heif'))).toBe(true)
  })
  // Chrome отдаёт HEIC с пустым type, а drag&drop с макоси — вообще без него.
  it('falls back to the extension when the browser gives no mime', () => {
    expect(isHeic(file('IMG_5564.HEIC'))).toBe(true)
    expect(isHeic(file('IMG_5564.heif'))).toBe(true)
  })
  it('leaves everything else alone', () => {
    expect(isHeic(file('photo.jpg', 'image/jpeg'))).toBe(false)
    expect(isHeic(file('scan.pdf', 'application/pdf'))).toBe(false)
    expect(isHeic(file('heic-notes.txt', 'text/plain'))).toBe(false)
  })
})
