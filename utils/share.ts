// Share target: «Поделиться» из галереи телефона → cutbg. SW (public/sw-share.js)
// кладёт присланные файлы в Cache Storage, /share предлагает тулы, а DropZone
// тула с ?shared=1 забирает файлы оттуда. Формат кеша общий — он здесь
// (sw-share.js — классический скрипт без сборки, поэтому там он продублирован).

export const SHARE_CACHE = 'cutbg-share'
// Ключ = порядковый номер + имя: из Cache API порядок ключей не гарантирован,
// а имя файла иначе пришлось бы тащить отдельным заголовком.
export const SHARE_PREFIX = '/__share/'

export function shareKey(i: number, name: string): string {
  return `${SHARE_PREFIX}${i}/${encodeURIComponent(name || 'file')}`
}

export function parseShareKey(url: string): { i: number; name: string } | null {
  const m = new URL(url, 'http://x').pathname.match(/^\/__share\/(\d+)\/(.+)$/)
  if (!m) return null
  try {
    return { i: Number(m[1]), name: decodeURIComponent(m[2]) }
  } catch {
    return { i: Number(m[1]), name: m[2] }
  }
}

// Android иногда присылает файл без MIME (или application/octet-stream) —
// тогда тип восстанавливаем по расширению, иначе accept="image/*" его отбросит.
const EXT_TYPES: Record<string, string> = {
  jpg: 'image/jpeg',
  jpeg: 'image/jpeg',
  png: 'image/png',
  webp: 'image/webp',
  gif: 'image/gif',
  avif: 'image/avif',
  bmp: 'image/bmp',
  heic: 'image/heic',
  heif: 'image/heif',
  pdf: 'application/pdf',
}

const ext = (name: string) => (name.match(/\.([a-z0-9]+)$/i)?.[1] || '').toLowerCase()

export function guessType(name: string, type = ''): string {
  if (type && type !== 'application/octet-stream') return type
  return EXT_TYPES[ext(name)] || type
}

export const isHeic = (f: { name: string; type?: string }) =>
  /^image\/hei[cf]/.test(guessType(f.name, f.type)) || /^hei[cf]$/.test(ext(f.name))
export const isPdf = (f: { name: string; type?: string }) => guessType(f.name, f.type) === 'application/pdf'
export const isImage = (f: { name: string; type?: string }) => guessType(f.name, f.type).startsWith('image/')

// Та же логика, что у <input accept>: список через запятую из .ext, type/* и type/sub.
export function acceptsFile(accept: string | undefined, f: { name: string; type?: string }): boolean {
  if (!accept) return true
  const type = guessType(f.name, f.type).toLowerCase()
  const e = '.' + ext(f.name)
  return accept
    .split(',')
    .map((s) => s.trim().toLowerCase())
    .filter(Boolean)
    .some((a) => (a.startsWith('.') ? a === e : a.endsWith('/*') ? type.startsWith(a.slice(0, -1)) : a === type))
}

// Какие тулы предложить на /share — по составу присланного. Порядок = по
// популярности; HEIC-конвертер только если среди файлов есть HEIC.
export function toolsForShared(files: { name: string; type?: string }[]): { images: string[]; pdfs: string[] } {
  const images: string[] = []
  const pdfs: string[] = []
  if (files.some(isImage)) {
    images.push('remove-background', 'compress-image')
    if (files.some(isHeic)) images.push('heic-to-jpg')
    images.push('convert-image', 'resize-image', 'crop-image', 'remove-metadata', 'image-to-pdf')
  }
  if (files.some(isPdf)) pdfs.push('merge-pdf', 'split-pdf', 'compress-pdf', 'pdf-to-jpg')
  return { images, pdfs }
}

// Языки, на которых есть сайт; SW шлёт на /share без префикса (он не знает
// язык человека), а страница сама уезжает на его локаль. Выбор — как у
// браузера: первый из navigator.languages, который мы поддерживаем.
export const LAST_LOCALE_KEY = 'last-locale'

export function pickLocale(preferred: readonly string[], supported: readonly string[], fallback = 'en'): string {
  for (const p of preferred) {
    const base = p.toLowerCase().split('-')[0]
    if (supported.includes(base)) return base
  }
  return fallback
}
