import { describe, expect, it } from 'vitest'
import { existsSync } from 'node:fs'
import { GOOGLE_INDEXED, INDEXED_LOCALES, LOCALIZED_INDEXABLE, isGoogleIndexable, isIndexable, splitLocalePath } from '../../utils/indexing'
import { compressPresets, resizePresets } from '../../utils/presets'

describe('isIndexable', () => {
  it('keeps every English page', () => {
    for (const p of ['/', '/compress-image', '/resize-image', '/blog/clip-to-png', '/alternatives/tinypng', '/about'])
      expect(isIndexable(p)).toBe(true)
  })
  it('keeps only English variants with their own guide or demand', () => {
    for (const p of ['/compress-image-to-100kb', '/resize-image-passport-photo', '/resize-image-linkedin-post'])
      expect(isIndexable(p)).toBe(true)
    for (const p of ['/compress-image-to-200kb', '/resize-image-facebook-post', '/convert/png-to-jpg'])
      expect(isIndexable(p)).toBe(false)
  })
  it('indexes every remaining English preset (each has its own guide)', () => {
    for (const p of compressPresets) expect(isIndexable(`/compress-image-to-${p.slug}`), p.slug).toBe(true)
    for (const p of resizePresets) expect(isIndexable(`/resize-image-${p.slug}`), p.slug).toBe(true)
  })
  it('indexes a localized tool/preset page only if it has a guide in that language', () => {
    for (const loc of INDEXED_LOCALES)
      for (const page of LOCALIZED_INDEXABLE) {
        expect(isIndexable(`/${loc}/${page}`), `${loc}/${page}`).toBe(true)
        expect(existsSync(`content/guides/${page}/${loc}.md`), `content/guides/${page}/${loc}.md`).toBe(true)
      }
  })
  it('keeps home, tools and featured presets on traffic locales', () => {
    for (const p of ['/id', '/vi/', '/th/remove-background', '/id/compress-image-to-100kb', '/vi/resize-image-4k', '/ja', '/ja/remove-background'])
      expect(isIndexable(p)).toBe(true)
  })
  it('drops the long tail on traffic locales', () => {
    for (const p of ['/id/blog', '/id/blog/clip-to-png', '/vi/alternatives/tinypng', '/th/convert/png-to-jpg', '/id/compress-image-to-3mb', '/ja/blog/clip-to-png'])
      expect(isIndexable(p)).toBe(false)
  })
  it('drops other locales entirely', () => {
    for (const p of ['/de', '/de/compress-image', '/hi/remove-background', '/zh/compress-image-to-100kb', '/fr/compress-image-to-100kb', '/ko/compress-image-to-2mb', '/ru/resize-image-4k'])
      expect(isIndexable(p)).toBe(false)
  })
  it('reopens single articles with proven demand, nothing around them', () => {
    for (const p of ['/vi/blog/compress-image-to-100kb', '/th/blog/how-to-compress-images-for-email/'])
      expect(isIndexable(p)).toBe(true)
    for (const p of ['/vi/blog', '/hi/blog', '/hi', '/id/blog/compress-image-to-100kb', '/hi/blog/compress-image-to-100kb'])
      expect(isIndexable(p)).toBe(false)
  })
  it('never indexes the share target', () => {
    expect(isIndexable('/share')).toBe(false)
    expect(isIndexable('/id/share')).toBe(false)
  })
  it('never indexes the donate page, but indexes the QR generator like any tool', () => {
    expect(isIndexable('/donate')).toBe(false)
    expect(isIndexable('/th/donate')).toBe(false)
    expect(isIndexable('/qr-code-generator')).toBe(true)
    expect(isIndexable('/th/qr-code-generator')).toBe(true)
    expect(isIndexable('/de/qr-code-generator')).toBe(false)
  })
  it('accepts absolute URLs with query strings', () => {
    expect(splitLocalePath('https://www.cutbg.org/id/crop-image/?x=1#y')).toEqual({ locale: 'id', rest: 'crop-image' })
    expect(isIndexable('https://www.cutbg.org/de/crop-image')).toBe(false)
  })
})

describe('isGoogleIndexable', () => {
  it('opens exactly the 20 listed pages', () => {
    expect(GOOGLE_INDEXED.size).toBe(20)
    for (const p of ['/', '/th/remove-background', '/ja', '/ja/', '/id/compress-image', 'https://www.cutbg.org/about?x=1'])
      expect(isGoogleIndexable(p), p).toBe(true)
  })
  it('closes everything else, including the old core', () => {
    for (const p of ['/id', '/vi/compress-image', '/compress-pdf', '/compress-image-to-100kb', '/blog/clip-to-png', '/de/remove-background', '/share', '/donate'])
      expect(isGoogleIndexable(p), p).toBe(false)
  })
  it('lists only pages that the wider core already serves', () => {
    for (const p of GOOGLE_INDEXED) expect(isIndexable(`/${p}`), p).toBe(true)
  })
})
