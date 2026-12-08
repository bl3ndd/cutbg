// Импортируется сгенерированным sw.js (см. pwa.workbox.importScripts в nuxt.config.ts).
//
// Web Share Target: в установленном приложении «Поделиться → cutbg» из галереи
// шлёт multipart POST на /share (manifest.share_target). Статический хостинг POST
// не примет, поэтому ловим его здесь: файлы — в Cache Storage, ответ — 303 на
// GET /share?n=<сколько>, где страница предложит тулы. Формат ключей тот же,
// что в utils/share.ts (здесь без сборки, поэтому продублирован).
// Наш fetch-листенер зарегистрирован раньше workbox-овских — и он отвечает
// только на POST /share, всё остальное идёт дальше как было.
const SHARE_CACHE = 'cutbg-share'

self.addEventListener('fetch', (event) => {
  const req = event.request
  if (req.method !== 'POST') return
  const url = new URL(req.url)
  if (url.origin !== self.location.origin || url.pathname.replace(/\/+$/, '') !== '/share') return

  event.respondWith(
    (async () => {
      let n = 0
      try {
        const form = await req.formData()
        const files = form.getAll('files').filter((f) => f && typeof f !== 'string')
        // Прошлый шаринг, который так и не открыли в туле, — выкидываем.
        await caches.delete(SHARE_CACHE)
        const cache = await caches.open(SHARE_CACHE)
        await Promise.all(
          files.map((f, i) =>
            cache.put(
              `/__share/${i}/${encodeURIComponent(f.name || 'file')}`,
              new Response(f, { headers: { 'content-type': f.type || 'application/octet-stream' } }),
            ),
          ),
        )
        n = files.length
      } catch {
        /* битая форма / нет места — /share покажет «ничего не получено» */
      }
      return Response.redirect(new URL(`/share?n=${n}`, self.location.origin).href, 303)
    })(),
  )
})
