// Минимальный статик-сервер для E2E: отдаёт пре-рендеренный .output/public.
// Тестим ровно то, что деплоится (без dev-компиляции и Vite-reload флака).
import { createServer } from 'node:http'
import { readFile, stat } from 'node:fs/promises'
import { join, extname } from 'node:path'

const root = new URL('../.output/public/', import.meta.url).pathname
const PORT = Number(process.env.PORT) || 3000
const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript',
  '.mjs': 'text/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.xml': 'application/xml',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
  '.webmanifest': 'application/manifest+json',
  '.txt': 'text/plain',
  '.xsl': 'application/xml',
  '.wasm': 'application/wasm',
  '.webp': 'image/webp',
}

async function pick(p) {
  for (const c of [p, join(p, 'index.html'), p + '.html']) {
    try {
      const s = await stat(join(root, c))
      if (s.isFile()) return join(root, c)
    } catch {
      /* try next */
    }
  }
  return join(root, '404.html')
}

createServer(async (req, res) => {
  const p = decodeURIComponent((req.url || '/').split('?')[0])
  const file = await pick(p === '/' ? 'index.html' : p.replace(/^\//, ''))
  try {
    const body = await readFile(file)
    res.setHeader('content-type', TYPES[extname(file)] || 'application/octet-stream')
    res.end(body)
  } catch {
    res.statusCode = 404
    res.end('404')
  }
}).listen(PORT, () => console.log(`static server on http://localhost:${PORT}`))
