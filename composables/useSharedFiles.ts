import { SHARE_CACHE, guessType, parseShareKey } from '~/utils/share'

// Файлы, присланные через «Поделиться» (их кладёт public/sw-share.js).
// Без Cache API (http, старый браузер, приватный режим Firefox) — пусто, без ошибок.
export async function readSharedFiles(): Promise<File[]> {
  if (typeof caches === 'undefined') return []
  try {
    if (!(await caches.has(SHARE_CACHE))) return []
    const cache = await caches.open(SHARE_CACHE)
    const out: { i: number; file: File }[] = []
    for (const req of await cache.keys()) {
      const key = parseShareKey(req.url)
      const res = key && (await cache.match(req))
      if (!key || !res) continue
      const blob = await res.blob()
      out.push({ i: key.i, file: new File([blob], key.name, { type: guessType(key.name, blob.type) }) })
    }
    return out.sort((a, b) => a.i - b.i).map((x) => x.file)
  } catch {
    return []
  }
}

export async function clearSharedFiles(): Promise<void> {
  try {
    if (typeof caches !== 'undefined') await caches.delete(SHARE_CACHE)
  } catch {
    /* нечего чистить */
  }
}

// Query текущей страницы. При гидрации пререндеренной страницы роутер Nuxt на
// ~100 мс подменяет URL на путь без query (страница собрана без него) и только
// потом возвращает — onMounted попадает ровно в это окно. Поэтому при прямом
// заходе берём query из записи навигации документа, при переходе внутри
// сайта — из location (там он уже на месте).
export function currentSearchParams(): URLSearchParams {
  const here = new URL(location.href)
  if (here.search) return here.searchParams
  const nav = performance.getEntriesByType?.('navigation')[0] as PerformanceNavigationTiming | undefined
  if (nav?.name) {
    const doc = new URL(nav.name)
    const norm = (p: string) => p.replace(/\/+$/, '')
    if (norm(doc.pathname) === norm(here.pathname)) return doc.searchParams
  }
  return here.searchParams
}
