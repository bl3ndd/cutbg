// Аналитика — только свой Umami (stats.babyfooddiary.com): без cookies, без согласия.
// Firebase/GA4 и баннер согласия убраны 2026-11-25 — Umami и так видел всех, GA — лишь принявших.

// Все НЕ-дефолтные локали (en = корень без префикса). Держать в синхроне с nuxt.config i18n.locales.
const LOCALES = ['es', 'pt', 'fr', 'de', 'it', 'ru', 'tr', 'id', 'hi', 'ja', 'pl', 'nl', 'vi', 'th', 'ko', 'zh']

export default defineNuxtPlugin((nuxtApp) => {
  // Текущий контекст: тул (без префикса локали) + локаль — добавляется в каждое событие.
  function ctx() {
    const parts = location.pathname.replace(/^\/|\/$/g, '').split('/').filter(Boolean)
    let locale = 'en'
    let rest = parts
    if (parts.length && LOCALES.includes(parts[0])) {
      locale = parts[0]
      rest = parts.slice(1)
    }
    return { tool: rest.join('/') || 'home', locale }
  }

  type Umami = { track: (f: (p: Record<string, unknown>) => Record<string, unknown>) => void }
  const umami = () => (window as unknown as { umami?: Umami }).umami

  // url — текущий адрес на момент события. Автоподсчёт выключен, и трекер помнит адрес
  // первой загрузки: без этого события после перехода внутри сайта писались на landing-страницу.
  function track(event: string, params: Record<string, unknown> = {}) {
    const data = { ...ctx(), ...params }
    try {
      umami()?.track((p) => ({ ...p, url: location.pathname + location.search, name: event, data }))
    } catch {
      /* тихо игнорим — аналитика не должна ронять UI */
    }
  }

  // Итог работы тула ловим по DOM, а не правкой 27 страниц: у всех результат —
  // ссылка <a download>, ошибка — <p role="alert">. Событие шлём, когда элемент
  // появился или сменил содержимое (новый файл → новый blob: URL / новый текст).
  function watchOutcomes() {
    const seen = new WeakMap<Element, string>()
    const t0 = { at: 0 }
    // Один tool_result на один выбор файла: иначе перерисовки результата (смена фона
    // на remove-background, ползунок качества) считались новыми результатами —
    // в GA выходило 52 результата на 24 загрузки.
    let armed = true
    window.addEventListener('cutbg:file-selected', () => {
      t0.at = performance.now()
      armed = true
    })
    // Пример с remove-background — не результат на файле человека, tool_result не шлём.
    window.addEventListener('cutbg:sample-selected', () => (armed = false))
    const check = () => {
      document.querySelectorAll('main a[download]').forEach((a) => {
        const key = a.getAttribute('href') || ''
        if (!key || seen.get(a) === key) return
        seen.set(a, key)
        if (!armed) return
        armed = false
        const name = a.getAttribute('download') || ''
        track('tool_result', {
          file_ext: fileExt(name),
          batch: name.endsWith('.zip'),
          ...(t0.at ? { seconds: Math.round((performance.now() - t0.at) / 100) / 10 } : {}),
        })
      })
      document.querySelectorAll('main [role="alert"]').forEach((el) => {
        // data-track-message — текст без имён файлов (merge-pdf), иначе что видно на экране.
        const msg = ((el as HTMLElement).dataset.trackMessage ?? el.textContent ?? '').replace(/\s+/g, ' ').trim()
        if (!msg || seen.get(el) === msg) return
        seen.set(el, msg)
        track('tool_error', { message: msg.slice(0, 100) })
      })
    }
    let queued = false
    new MutationObserver(() => {
      if (queued) return
      queued = true
      setTimeout(() => ((queued = false), check()), 300)
    }).observe(document.body, { subtree: true, childList: true, attributes: true, attributeFilter: ['href'], characterData: true })
  }

  // Просмотр страницы в Umami: один на каждый новый адрес (автоподсчёт выключен в nuxt.config).
  let lastPv = ''
  function pageview() {
    // Сравниваем только путь: при гидрации Nuxt трогает query (utm_…) несколько раз подряд.
    const u = location.pathname
    if (u === lastPv) return
    lastPv = u
    try {
      umami()?.track((p) => ({ ...p, url: location.pathname + location.search }))
    } catch {
      /* тихо игнорим */
    }
  }
  nuxtApp.$router.afterEach(() => setTimeout(pageview, 50))

  // Клики и итоги тулов — делегированные слушатели на document.
  let wired = false
  function wire() {
    if (wired) return
    wired = true
    // Глобальный делегированный трекинг — ловит клик по ЛЮБОЙ кнопке/ссылке/селекту.
    document.addEventListener(
      'click',
      (e) => {
        const el = (e.target as HTMLElement)?.closest?.(
          'button, a, [role="button"], select, input[type="range"]',
        ) as HTMLElement | null
        if (!el) return
        let event = (el as HTMLElement).dataset?.track
        if (!event) {
          if (el.tagName === 'A' && el.hasAttribute('download')) event = 'file_download'
          else if (el.tagName === 'A') event = 'link_click'
          else event = 'button_click'
        }
        const label = ((el as HTMLElement).dataset?.trackLabel ||
          el.getAttribute('aria-label') ||
          el.getAttribute('title') ||
          el.textContent ||
          '')
          .replace(/\s+/g, ' ')
          .trim()
          .slice(0, 60)
        if (event === 'file_download') {
          const name = el.getAttribute('download') || ''
          track(event, { file_ext: fileExt(name), batch: name.endsWith('.zip') })
          return
        }
        const href = el.getAttribute('href')
        track(event, { label, ...(href && !href.startsWith('blob:') ? { href } : {}) })
      },
      { capture: true },
    )

    watchOutcomes()
  }

  if (document.readyState === 'complete') (wire(), pageview())
  else window.addEventListener('load', () => (wire(), pageview()), { once: true })

  return { provide: { track } }
})
