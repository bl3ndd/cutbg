// Импортируется сгенерированным sw.js (см. pwa.workbox.importScripts в nuxt.config.ts).
//
// Service worker привязан к origin, а cutbg.org и www.cutbg.org — разные origin.
// На голом домене SW не нужен вообще: он только мешает 308-редиректу уехать на www.
// Поэтому на любом хосте кроме канонического — самоуничтожаемся, чистим кеши
// и перезагружаем открытые вкладки, чтобы редирект наконец отработал.
const CANONICAL_HOST = 'www.cutbg.org'

if (self.location.hostname !== CANONICAL_HOST && self.location.hostname !== 'localhost') {
  self.addEventListener('install', () => self.skipWaiting())

  self.addEventListener('activate', (event) => {
    event.waitUntil(
      (async () => {
        await self.registration.unregister()
        await Promise.all((await caches.keys()).map((key) => caches.delete(key)))
        const clients = await self.clients.matchAll({ type: 'window' })
        for (const client of clients) client.navigate(client.url)
      })(),
    )
  })
}
