import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import matter from 'gray-matter'
import { marked } from 'marked'

// Одна статья под нужную локаль с отрендеренным HTML — markdown парсится только на сервере (билд).
// content/blog/<slug>/<locale>.md, фоллбэк на en.md.
export default defineEventHandler(async (event) => {
  const slug = getRouterParam(event, 'slug') || ''
  if (!/^[a-z0-9-]+$/.test(slug)) throw createError({ statusCode: 404 })
  const locale = String(getQuery(event).locale || 'en')
  const base = join(process.cwd(), 'content/blog', slug)
  let raw: string
  try {
    raw = await readFile(join(base, `${locale}.md`), 'utf8')
  } catch {
    try {
      raw = await readFile(join(base, 'en.md'), 'utf8')
    } catch {
      throw createError({ statusCode: 404, statusMessage: 'Article not found' })
    }
  }
  const { data, content } = matter(raw)
  return {
    slug,
    title: String(data.title || ''),
    description: String(data.description || ''),
    date: String(data.date || ''),
    keyword: String(data.keyword || ''),
    tool: String(data.tool || ''),
    html: localizeLinks(await marked.parse(content), locale),
  }
})
