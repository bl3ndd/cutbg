import { readdir, readFile } from 'node:fs/promises'
import { join } from 'node:path'
import matter from 'gray-matter'

// Список статей блога (мета) под нужную локаль — читается из content/blog/<slug>/<locale>.md
// на билде/пререндере. Фоллбэк на en.md, если перевода нет.
export default defineEventHandler(async (event) => {
  const locale = String(getQuery(event).locale || 'en')
  const dir = join(process.cwd(), 'content/blog')
  let slugs: string[] = []
  try {
    slugs = (await readdir(dir, { withFileTypes: true })).filter((e) => e.isDirectory()).map((e) => e.name)
  } catch {
    return []
  }
  const items = await Promise.all(
    slugs.map(async (slug) => {
      const base = join(dir, slug)
      let raw: string
      try {
        raw = await readFile(join(base, `${locale}.md`), 'utf8')
      } catch {
        try {
          raw = await readFile(join(base, 'en.md'), 'utf8')
        } catch {
          return null
        }
      }
      const { data } = matter(raw)
      return {
        slug,
        title: String(data.title || ''),
        description: String(data.description || ''),
        date: String(data.date || ''),
      }
    }),
  )
  return items.filter((x): x is NonNullable<typeof x> => !!x).sort((a, b) => (a.date < b.date ? 1 : -1))
})
