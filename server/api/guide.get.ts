import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import matter from 'gray-matter'
import { marked } from 'marked'

// Гайд под инструментом: content/guides/<key>/<locale>.md, где key — путь страницы
// без локали, «/» → «--» (convert/webp-to-png → convert--webp-to-png).
// Без фоллбэка на en: английский текст на /id/… — это ровно те дубли, из-за
// которых Google не индексировал языковые версии. Нет файла — нет блока.
export default defineEventHandler(async (event) => {
  const slug = String(getQuery(event).slug || '')
  const locale = String(getQuery(event).locale || 'en')
  if (!/^[a-z0-9/-]+$/.test(slug) || !/^[a-z]{2}$/.test(locale)) return null
  const file = join(process.cwd(), 'content/guides', slug.replace(/\//g, '--'), `${locale}.md`)
  let raw: string
  try {
    raw = await readFile(file, 'utf8')
  } catch {
    return null
  }
  // Битый front matter (двоеточие в заголовке без кавычек) не должен ронять
  // пререндер страницы инструмента — просто без гайда; ловит unit-тест.
  let parsed: ReturnType<typeof matter>
  try {
    parsed = matter(raw)
  } catch {
    return null
  }
  const { data, content } = parsed
  return {
    title: String(data.title || ''),
    html: localizeLinks(await marked.parse(content), locale),
  }
})
