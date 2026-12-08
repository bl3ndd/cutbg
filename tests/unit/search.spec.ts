import { readFileSync, readdirSync } from 'node:fs'
import { describe, it, expect } from 'vitest'
import { tools } from '../../utils/tools'
import { normalize, searchTools, splitKeywords, type SearchDoc } from '../../utils/search'

const LOCALES_DIR = new URL('../../i18n/locales/', import.meta.url)
const messages = (code: string) => JSON.parse(readFileSync(new URL(`${code}.json`, LOCALES_DIR), 'utf8'))

// Те же документы, что собирает components/ToolSearch.vue.
function docsFor(code: string): SearchDoc[] {
  const m = messages(code)
  return tools.map((tool) => {
    const loc = m.tools?.[tool.slug] ?? {}
    const kw = m.ui?.search?.kw?.[tool.slug]
    return {
      slug: tool.slug,
      title: loc.title ?? tool.title,
      description: loc.desc ?? tool.description,
      extra: [tool.title, tool.keyword, ...tool.keywords, ...(kw ? splitKeywords(kw) : [])],
    }
  })
}
const top = (q: string, code = 'en') => searchTools(q, docsFor(code)).map((d) => d.slug)

describe('normalize', () => {
  it('lowercases, drops Latin accents and punctuation, keeps Thai marks', () => {
    expect(normalize('  Réduire   l’IMAGE ')).toBe('reduire l image')
    expect(normalize('Ёлка')).toBe('елка')
    expect(normalize('ลบพื้นหลัง')).toBe('ลบพื้นหลัง'.normalize('NFKD'))
  })
})

describe('searchTools', () => {
  it('finds tools by title, English synonyms and format names', () => {
    expect(top('remove bg')[0]).toBe('remove-background')
    expect(top('heic')[0]).toBe('heic-to-jpg')
    expect(top('qr')[0]).toBe('qr-code-generator')
    expect(top('wifi')).toEqual(['qr-code-generator'])
    expect(top('merge')[0]).toBe('merge-pdf')
    expect(top('pdf').length).toBeGreaterThanOrEqual(8)
    expect(top('exif').slice(0, 2).sort()).toEqual(['exif-viewer', 'remove-metadata'])
  })

  it('needs every word of the query and ranks title hits first', () => {
    expect(top('compress pdf')[0]).toBe('compress-pdf')
    expect(top('compress image')[0]).toBe('compress-image')
    expect(top('pdf jpg')[0]).toBe('pdf-to-jpg')
    expect(top('zzzz')).toEqual([])
    expect(top('   ')).toEqual([])
  })

  it('caps the list', () => {
    expect(searchTools('e', docsFor('en')).length).toBe(8)
    expect(searchTools('e', docsFor('en'), 3).length).toBe(3)
  })

  it('searches the localized title plus English synonyms', () => {
    expect(top('фон', 'ru')[0]).toBe('remove-background')
    expect(top('фон', 'ru')).not.toContain('heic-to-jpg') // «айфон» — не про фон
    expect(top('сжать', 'ru').slice(0, 2).sort()).toEqual(['compress-image', 'compress-pdf'])
    expect(top('размер', 'ru')).toContain('resize-image')
    expect(top('jpg', 'ru')).toContain('heic-to-jpg')
    expect(top('背景', 'ja')[0]).toBe('remove-background')
    expect(top('圧縮', 'ja')).toContain('compress-image')
    expect(top('ลบพื้นหลัง', 'th')[0]).toBe('remove-background')
    expect(top('redimensionar', 'es')[0]).toBe('resize-image')
    expect(top('qr', 'zh')[0]).toBe('qr-code-generator')
  })
})

describe('search translations', () => {
  const codes = readdirSync(LOCALES_DIR).filter((f) => f.endsWith('.json')).map((f) => f.replace('.json', ''))

  it('every locale has the UI strings with their placeholders', () => {
    expect(codes.length).toBe(17)
    for (const code of codes) {
      const s = messages(code).ui?.search
      for (const k of ['label', 'placeholder', 'open', 'close', 'noResults', 'count']) expect(s?.[k], `${code} ${k}`).toBeTruthy()
      expect(s.noResults, code).toContain('{q}')
      expect(s.count, code).toContain('{n}')
    }
  })

  it('non-English locales have keywords for every tool, without vue-i18n special characters', () => {
    for (const code of codes.filter((c) => c !== 'en')) {
      const kw = messages(code).ui.search.kw
      for (const tool of tools) {
        const v = kw?.[tool.slug]
        expect(v, `${code} ${tool.slug}`).toBeTruthy()
        expect(v, `${code} ${tool.slug}`).not.toMatch(/[|<>@{}]/)
        expect(splitKeywords(v).length, `${code} ${tool.slug}`).toBeGreaterThanOrEqual(3)
      }
    }
  })
})
