// Вкладка, открытая до деплоя, ссылается на старые файлы (/_nuxt/<hash>.js, файл воркера) —
// после деплоя их уже нет, и тул падает «при загрузке движка». Сверяем свою сборку с
// /_nuxt/builds/latest.json: если вышла новая — один раз перезагружаем страницу
// (флаг в sessionStorage, чтобы не уйти в цикл, если причина другая).
export default defineNuxtPlugin(() => {
  const buildId = useRuntimeConfig().app.buildId
  const KEY = 'cutbg:stale-reload'

  async function reloadIfStale(): Promise<boolean> {
    try {
      const r = await fetch(`/_nuxt/builds/latest.json?t=${Date.now()}`, { cache: 'no-store' })
      if (!r.ok) return false
      const { id } = (await r.json()) as { id?: string }
      if (!id || id === buildId) return false
      if (sessionStorage.getItem(KEY) === id) return false // уже перезагружались ради этой сборки
      sessionStorage.setItem(KEY, id)
      location.reload()
      return true
    } catch {
      return false
    }
  }

  // Динамический import чанка (pdf-lib, heic и т.п.) не загрузился — та же причина.
  window.addEventListener('vite:preloadError', () => {
    void reloadIfStale()
  })

  return { provide: { reloadIfStale } }
})
