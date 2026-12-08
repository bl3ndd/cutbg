import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import matter from 'gray-matter'
import { splitLocalePath } from '../../utils/indexing'

// Дата статьи из content/blog/<slug>/en.md (блог индексируется только по-английски).
// Для не-блоговых URL и при отсутствии файла — undefined, sitemap остаётся без lastmod.
export function blogLastmod(loc: string, root = process.cwd()): string | undefined {
  const m = loc.replace(/^https?:\/\/[^/]+/, '').match(/^\/(?:[a-z]{2}\/)?blog\/([a-z0-9-]+)\/?$/)
  if (!m) return undefined
  try {
    const { data } = matter(readFileSync(join(root, 'content/blog', m[1], 'en.md'), 'utf8'))
    return /^\d{4}-\d{2}-\d{2}$/.test(String(data.date)) ? String(data.date) : undefined
  } catch {
    return undefined
  }
}

// Дата страницы тула/пресета/alternatives — поле `updated` в гайде под ней
// (content/guides/<путь, «/» → «--»>/<locale>.md). Ставится руками при содержательной
// правке гайда — не временем сборки (см. e87f4da: такому lastmod Google не верит).
// Нет гайда или поля — undefined, URL остаётся без lastmod.
export function guideLastmod(loc: string, root = process.cwd()): string | undefined {
  const { locale, rest } = splitLocalePath(loc)
  if (!rest || !/^[a-z0-9/-]+$/.test(rest)) return undefined
  try {
    const { data } = matter(readFileSync(join(root, 'content/guides', rest.replace(/\//g, '--'), `${locale}.md`), 'utf8'))
    const d = data.updated instanceof Date ? data.updated.toISOString().slice(0, 10) : String(data.updated ?? '')
    return /^\d{4}-\d{2}-\d{2}$/.test(d) ? d : undefined
  } catch {
    return undefined
  }
}
