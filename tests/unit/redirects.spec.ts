import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { compressPresets, resizePresets } from '../../utils/presets'
import { tools } from '../../utils/tools'

// Пресеты и пары конвертации, удалённые 23.11.2026 (нет спроса по GSC/Bing/GA).
// Каждый их URL на каждом языке должен 301-вести на свой тул на том же языке.
const REMOVED = [
  ...['30kb', '40kb', '50kb', '150kb', '200kb', '300kb', '500kb', '3mb'].map((s) => [`compress-image-to-${s}`, 'compress-image']),
  ...['youtube-thumbnail', 'twitter-header', 'facebook-cover', '1024x1024', 'linkedin-banner', 'pinterest-pin', 'profile-picture',
    'discord-emoji', 'twitter-post', 'facebook-post', 'youtube-banner', 'instagram-portrait', 'a4', '35x45-mm'].map((s) => [`resize-image-${s}`, 'resize-image']),
  ...['png-to-jpg', 'jpg-to-png', 'webp-to-png', 'webp-to-jpg', 'png-to-webp', 'jpg-to-webp', 'avif-to-jpg', 'avif-to-png'].map((s) => [`convert/${s}`, 'convert-image']),
]
const PREFIXES = ['', 'es/', 'pt/', 'fr/', 'de/', 'it/', 'ru/', 'tr/', 'id/', 'hi/', 'ja/', 'pl/', 'nl/', 'vi/', 'th/', 'ko/', 'zh/']

interface Rule { source: string; destination: string; statusCode?: number; has?: unknown }
const rules: Rule[] = JSON.parse(readFileSync('vercel.json', 'utf8')).redirects.filter((r: Rule) => !r.has)

// Подмножество синтаксиса path-to-regexp, которым пользуемся: литералы и `:name(a|b)`.
function compile(source: string) {
  const names: string[] = []
  const re = source.replace(/:([a-z]+)\(([^)]+)\)/g, (_, n, alt) => (names.push(n), `(${alt})`))
  return { re: new RegExp(`^${re}$`), names }
}
function resolve(path: string): { to: string; status?: number }[] {
  return rules.flatMap((r) => {
    const { re, names } = compile(r.source)
    const m = path.match(re)
    if (!m) return []
    let to = r.destination
    names.forEach((n, i) => (to = to.replace(`:${n}`, m[i + 1])))
    return [{ to, status: r.statusCode }]
  })
}

describe('redirects for removed preset/convert pages', () => {
  it('covers every removed URL in every locale with exactly one 301 to its tool', () => {
    let n = 0
    for (const [page, parent] of REMOVED)
      for (const pre of PREFIXES) {
        const hits = resolve(`/${pre}${page}`)
        expect(hits, `/${pre}${page}`).toEqual([{ to: `/${pre}${parent}`, status: 301 }])
        n++
      }
    expect(n).toBe(30 * 17)
  })
  it('lands on live tool pages that are not redirected themselves (no loops)', () => {
    const live = new Set(tools.filter((t) => t.status === 'live').map((t) => t.slug))
    for (const [, parent] of REMOVED) {
      expect(live.has(parent), parent).toBe(true)
      for (const pre of PREFIXES) expect(resolve(`/${pre}${parent}`), `/${pre}${parent}`).toEqual([])
    }
  })
  it('never redirects a page that still exists', () => {
    const kept = [...compressPresets.map((p) => `compress-image-to-${p.slug}`), ...resizePresets.map((p) => `resize-image-${p.slug}`)]
    for (const page of kept) for (const pre of PREFIXES) expect(resolve(`/${pre}${page}`), `/${pre}${page}`).toEqual([])
    for (const [page] of REMOVED) expect(kept).not.toContain(page)
  })
})
