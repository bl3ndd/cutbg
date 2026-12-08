import { describe, expect, it } from 'vitest'
import { fileExt } from '../../utils/analytics'

describe('fileExt', () => {
  it('lowercases the extension', () => expect(fileExt('IMG_0012.HEIC')).toBe('heic'))
  it('takes the last one', () => expect(fileExt('photo.min.webp')).toBe('webp'))
  it('handles missing extensions', () => expect(fileExt('README')).toBe('none'))
})
