import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, it, expect } from 'vitest'
import matter from 'gray-matter'
import { tools } from '../../utils/tools'
import { compressPresets, resizePresets } from '../../utils/presets'
import { alternatives } from '../../utils/alternatives'

// Гайды под тулами: content/guides/<страница>/<локаль>.md. Двоеточие в заголовке
// без кавычек ломает YAML, а ссылка на несуществующий тул — это 404 в выдаче.
const DIR = 'content/guides'
const LOCALES = ['en', 'es', 'pt', 'fr', 'de', 'it', 'ru', 'tr', 'id', 'hi', 'ja', 'pl', 'nl', 'vi', 'th', 'ko', 'zh']
const routes = new Set([
  ...tools.map((t) => `/${t.slug}`),
  ...compressPresets.map((p) => `/compress-image-to-${p.slug}`),
  ...resizePresets.map((p) => `/resize-image-${p.slug}`),
  ...alternatives.map((a) => `/alternatives/${a.slug}`),
])
const pages = readdirSync(DIR)

describe('guides', () => {
  for (const page of pages) {
    it(`${page}: every locale parses, has a title and links only to real pages`, () => {
      const route = `/${page.replace(/--/g, '/')}`
      expect(routes.has(route), `no page for ${route}`).toBe(true)
      // en обязателен; переводы добавляются отдельным шагом, проверяем те, что уже есть.
      const files = readdirSync(join(DIR, page))
      expect(files, `${page}: en.md`).toContain('en.md')
      for (const f of files) expect(LOCALES.map((l) => `${l}.md`), `${page}/${f}`).toContain(f)
      for (const loc of LOCALES.filter((l) => files.includes(`${l}.md`))) {
        const { data, content } = matter(readFileSync(join(DIR, page, `${loc}.md`), 'utf8'))
        expect(String(data.title || '').length, `${page}/${loc} title`).toBeGreaterThan(0)
        expect(content, `${page}/${loc}: only ### headings`).not.toMatch(/^#{1,2} /m)
        for (const [, href] of content.matchAll(/\]\((\/[^)\s#?]*)/g)) {
          expect(routes.has(href), `${page}/${loc} links to ${href}`).toBe(true)
        }
      }
    })
  }
})
