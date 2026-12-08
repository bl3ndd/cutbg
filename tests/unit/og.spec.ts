import { describe, expect, it } from 'vitest'
import { existsSync, readFileSync } from 'node:fs'
import { OG_LOCALES, OG_PAGES, ogFile, ogImagePath } from '../../utils/og'

describe('og images', () => {
  it('gives the listed pages their own card on the listed locales', () => {
    expect(ogImagePath('remove-background', 'en')).toBe('/og/remove-background-en.png')
    expect(ogImagePath('alternatives/remove-bg', 'ja')).toBe('/og/remove-background-ja.png') // comparison page: cutbg-only card
  })
  it('falls back to the site card everywhere else', () => {
    expect(ogImagePath('remove-background', 'de')).toBe('/og.png')
    expect(ogImagePath('compress-image', 'en')).toBe('/og.png')
    expect(ogImagePath('', 'en')).toBe('/og.png')
  })
  it('has every card rendered at 1200x630 (scripts/make-og.mjs)', () => {
    for (const p of Object.keys(OG_PAGES))
      for (const l of OG_LOCALES) {
        const f = `public${ogFile(p, l)}`
        expect(existsSync(f), f).toBe(true)
        const png = readFileSync(f)
        expect([png.readUInt32BE(16), png.readUInt32BE(20)], f).toEqual([1200, 630])
      }
  })
})
