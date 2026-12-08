import { createRequire } from 'node:module'
import { statSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { fetchBgModel } from './scripts/fetch-bg-model.mjs'
import { REMOVE_BG_CLOSE_AT } from './utils/alternatives'

// Каталог pdfjs-dist — отсюда раздаём его wasm/CMap/шрифты (см. nitro.publicAssets).
const pdfjsDir = dirname(createRequire(import.meta.url).resolve('pdfjs-dist/package.json'))

export default defineNuxtConfig({
  // Чанк страницы не загрузился (вкладка от прошлого деплоя) — перезагрузить сразу, а не на следующем переходе.
  experimental: { emitRouteChunkError: 'automatic-immediate' },
  compatibilityDate: '2025-01-01',
  devtools: { enabled: true },
  modules: [
    '@nuxtjs/tailwindcss',
    '@vite-pwa/nuxt',
    '@nuxtjs/i18n',
    '@nuxtjs/sitemap',
  ],
  css: ['~/assets/css/main.css'],

  // Локали как отдельные индексируемые страницы: en на корне, остальные с префиксом
  // (/es/…). hreflang добавляется автоматически, sitemap подхватывает все версии.
  i18n: {
    strategy: 'prefix_except_default',
    defaultLocale: 'en',
    langDir: 'locales',
    lazy: true,
    baseUrl: 'https://www.cutbg.org',
    locales: [
      { code: 'en', language: 'en-US', name: 'English', file: 'en.json' },
      { code: 'es', language: 'es-ES', name: 'Español', file: 'es.json' },
      { code: 'pt', language: 'pt-BR', name: 'Português', file: 'pt.json' },
      { code: 'fr', language: 'fr-FR', name: 'Français', file: 'fr.json' },
      { code: 'de', language: 'de-DE', name: 'Deutsch', file: 'de.json' },
      { code: 'it', language: 'it-IT', name: 'Italiano', file: 'it.json' },
      { code: 'ru', language: 'ru-RU', name: 'Русский', file: 'ru.json' },
      { code: 'tr', language: 'tr-TR', name: 'Türkçe', file: 'tr.json' },
      { code: 'id', language: 'id-ID', name: 'Bahasa Indonesia', file: 'id.json' },
      { code: 'hi', language: 'hi-IN', name: 'हिन्दी', file: 'hi.json' },
      { code: 'ja', language: 'ja-JP', name: '日本語', file: 'ja.json' },
      { code: 'pl', language: 'pl-PL', name: 'Polski', file: 'pl.json' },
      { code: 'nl', language: 'nl-NL', name: 'Nederlands', file: 'nl.json' },
      { code: 'vi', language: 'vi-VN', name: 'Tiếng Việt', file: 'vi.json' },
      { code: 'th', language: 'th-TH', name: 'ไทย', file: 'th.json' },
      { code: 'ko', language: 'ko-KR', name: '한국어', file: 'ko.json' },
      { code: 'zh', language: 'zh-Hans', name: '简体中文', file: 'zh.json' },
    ],
    bundle: { optimizeTranslationDirective: false },
  },

  // Канонический адрес сайта — из него sitemap строит абсолютные URL.
  site: {
    url: 'https://www.cutbg.org',
    name: 'cutbg',
  },
  // sitemap.xml генерится автоматически из пре-рендеренных роутов (реестр тулов).
  sitemap: {
    // autoLastmod берёт mtime файлов страниц — на Vercel это время checkout'а, то есть
    // каждая сборка «обновляла» все тулы разом, а у статей даты не было вовсе.
    // Такому lastmod Google перестаёт верить. Реальные даты ставит server/plugins/sitemap-indexable.ts.
    autoLastmod: false,
    // Служебная страница share target (noindex) — в sitemap ей не место.
    exclude: ['/share', '/**/share'],
    xslColumns: [
      { label: 'URL', width: '75%' },
      { label: 'Last Modified', select: 'sitemap:lastmod', width: '25%' },
    ],
  },

  // Nuxt вешает <link rel="prefetch"> на каждый динамический импорт страницы. Для
  // тяжёлых библиотек это значило, что любой зашедший на тул в фоне качал libheif
  // (1.4 МБ — нужен только для фото с айфона), pdf.js и т.п., даже не выбрав файл.
  // У нас 3/4 трафика мобильный — снимаем prefetch, грузим по факту использования.
  hooks: {
    // Модель обрезки фона (~56 МБ) — в public/bg-model/ до сборки, при любой команде
    // (nuxi build/generate/dev, в т.ч. на Vercel). Есть и целая — пропускаем; сбой — падаем.
    async 'build:before'() {
      await fetchBgModel()
    },
    'build:manifest'(manifest) {
      // По размеру, а не по имени: у части чанков в манифесте нет src (jszip,
      // ассет воркера pdf.js), только хеш. Мелочь (<50 КБ) префетчить можно.
      const dir = join(dirname(fileURLToPath(import.meta.url)), '.nuxt/dist/client/_nuxt')
      for (const entry of Object.values(manifest)) {
        try {
          if (statSync(join(dir, entry.file)).size > 50_000) entry.prefetch = false
        } catch {
          /* файла нет на диске — оставляем как есть */
        }
      }
    },
  },

  // Обрезка фона крутит тяжёлый WASM-инференс в Web Worker — воркерам нужен ES-формат,
  // иначе сборка динамических импортов @imgly падает на дефолтном iife.
  vite: {
    worker: { format: 'es' },
  },

  // Статический SEO-хаб: пре-рендерим все страницы, обходя ссылки с главной/футера.
  ssr: true,
  nitro: {
    prerender: {
      crawlLinks: true,
      routes: ['/'],
    },
    // Данные pdf.js (~4 МБ) кладём в /pdfjs/ прямо из node_modules — всегда той же
    // версии, что и библиотека, и без бинарников в репе. Грузятся по требованию:
    // wasm — только для JBIG2/JPX/CMYK-картинок, CMap — для CJK, шрифты — для PDF
    // без встроенных шрифтов.
    publicAssets: ['wasm', 'cmaps', 'standard_fonts', 'iccs'].map((d) => ({
      dir: join(pdfjsDir, d),
      baseURL: `/pdfjs/${d}`,
      maxAge: 60 * 60 * 24 * 30,
    })),
  },

  pwa: {
    // 'prompt', а не 'autoUpdate': тот после каждого деплоя активировал новый SW
    // посреди сессии и делал window.location.reload() — у вернувшихся посетителей
    // страница перезагружалась прямо во время обрезки фона (установка SW тянулась
    // параллельно с 56 МБ модели). Теперь новая версия ждёт, пока закроют вкладки,
    // и включается при следующем открытии. Окно «обновить?» не показываем: HTML и
    // так NetworkFirst, свежие страницы приходят из сети.
    registerType: 'prompt',
    manifest: {
      name: 'cutbg — Free In-Browser Image Tools',
      short_name: 'cutbg',
      description: 'Free image tools that run in your browser. No upload, no sign-up.',
      theme_color: '#f2efe8',
      background_color: '#f2efe8',
      display: 'standalone',
      start_url: '/',
      // id фиксирует «личность» приложения: без него Chrome берёт start_url, и смена
      // start_url когда-нибудь превратила бы установленное приложение в другое.
      id: '/',
      lang: 'en',
      dir: 'ltr',
      categories: ['photo', 'productivity', 'utilities'],
      // Долгий тап по иконке (Android) / правый клик (десктоп) — сразу в топ-тулы.
      shortcuts: [
        ['remove-background', 'Remove background'],
        ['compress-image', 'Compress image'],
        ['heic-to-jpg', 'HEIC to JPG'],
        ['merge-pdf', 'Merge PDF'],
      ].map(([slug, name]) => ({
        name,
        url: `/${slug}`,
        icons: [{ src: `/shortcuts/${slug}.png`, sizes: '96x96', type: 'image/png' }],
      })),
      // Скриншоты в окне установки (Richer Install UI на Android/десктопе). Снимаются
      // с собранного сайта: scripts/make-screenshots.mjs.
      screenshots: [
        { src: '/screenshots/home-narrow.webp', sizes: '540x1170', type: 'image/webp', form_factor: 'narrow', label: 'All cutbg tools on one screen' },
        { src: '/screenshots/remove-bg-narrow.webp', sizes: '540x1170', type: 'image/webp', form_factor: 'narrow', label: 'Remove a photo background right on your phone' },
        { src: '/screenshots/home-wide.webp', sizes: '1280x720', type: 'image/webp', form_factor: 'wide', label: 'Free image and PDF tools that run in your browser' },
      ],
      // «Поделиться → cutbg» из галереи. POST ловит SW (public/sw-share.js) — до
      // хостинга он не доходит; дальше /share предлагает тулы.
      share_target: {
        action: '/share',
        method: 'POST',
        enctype: 'multipart/form-data',
        params: {
          files: [{ name: 'files', accept: ['image/*', '.heic', '.heif', 'application/pdf'] }],
        },
      },
      icons: [
        { src: '/pwa-192x192.png', sizes: '192x192', type: 'image/png' },
        { src: '/pwa-512x512.png', sizes: '512x512', type: 'image/png' },
        // Отдельная maskable: фон в край, глиф внутри safe zone. Раньше maskable была
        // той же картинкой — Android обрезал её кругом вместе со скруглёнными углами.
        { src: '/pwa-maskable-512x512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
      ],
    },
    workbox: {
      // Только ассеты. Раньше сюда попадали html и json — из-за этого в precache
      // уезжали все 1283 страницы плюс их _payload.json (2743 записи), и каждый
      // посетитель тянул сайт целиком на первом визите. index.html оставлен:
      // на него завязан navigateFallback, без него SW падает на старте.
      globPatterns: ['**/*.{js,css,svg,png,ico,webmanifest}', 'index.html'],
      // Сам модуль дописывает в globPatterns '**/_payload.json' (payloadExtraction),
      // это ещё 1316 файлов. Раз навигацию из кеша мы больше не отдаём, они не нужны.
      // Плюс тяжёлые ленивые чанки: ORT (4 копии бандла), libheif (~1.4 МБ), pdfjs,
      // воркер обрезки фона и og.png — раньше каждый посетитель качал 6.6 МБ precache
      // ради тулов, которые большинство не открывает. Они уходят в runtime-кеш ниже.
      // pdfjs/ — данные pdf.js (wasm-фоллбеки в .js ~600 КБ попали бы под '**/*.js'),
      // нужны единицам и грузятся по требованию.
      globIgnores: ['**/_payload.json', '**/node_modules/**/*', '_nuxt/ort*', '_nuxt/*.worker*', 'og.png', 'og/**', 'pdfjs/**',
        // Модель обрезки фона (~56 МБ) — только по требованию, runtime-кеш ниже.
        'bg-model/**',
        // Картинки манифеста (скриншоты, ярлыки, большие иконки) браузер качает сам
        // при установке — в precache каждому посетителю они не нужны.
        'screenshots/**', 'shortcuts/**', 'pwa-512x512.png', 'pwa-maskable-512x512.png'],
      // Остальные тяжёлые чанки у Vite с безымянными хешами (CVLI7jKr.js) — по имени
      // их не поймать, поэтому смотрим в содержимое. Не нашли файл — режем по размеру.
      manifestTransforms: [
        async (entries) => {
          const { readFileSync, existsSync } = await import('node:fs')
          const { resolve } = await import('node:path')
          const dirs = ['.output/public', '.vercel/output/static', 'dist'].map((d) => resolve(d))
          const HEAVY = /onnxruntime|libheif|pdfjs|staticimgly/
          const manifest = entries.filter((e) => {
            if (!/\.m?js$/.test(e.url)) return true
            const dir = dirs.find((d) => existsSync(resolve(d, e.url)))
            if (!dir) return e.size < 400_000
            return !HEAVY.test(readFileSync(resolve(dir, e.url), 'utf8'))
          })
          return { manifest, warnings: [] }
        },
      ],
      // Хешированные ассеты неизменны → CacheFirst. Отдельный кеш, не precache:
      // cleanupOutdatedCaches и смена манифеста его не трогают, поэтому вкладка,
      // открытая до деплоя, по-прежнему достаёт уже скачанные старые чанки
      // (на сервере их после деплоя нет). Модель обрезки фона — свой кеш ниже.
      runtimeCaching: [
        // Офлайн для уже открытых страниц: NetworkFirst — пока есть сеть, страница
        // всегда свежая из сети; кеш только когда сети нет или она висит > 4 с.
        // Почему это безопасно, хотя navigateFallback ломал сайт: тот отдавал ОДИН
        // шелл (index.html) на ЛЮБОЙ URL и до сети не ходил — новые страницы
        // становились 404, а 308 с голого домена не срабатывал. Здесь на каждый
        // URL — только его собственный ответ, полученный из сети, и только 200:
        // редирект на навигации приходит в SW как opaqueredirect (status 0), 404 —
        // как 404, ни то ни другое в кеш не попадает и браузер получает как есть.
        // На голом домене SW нет вообще (sw-guard.js), так что 308 не затронут.
        {
          urlPattern: ({ request, sameOrigin }) => sameOrigin && request.mode === 'navigate',
          handler: 'NetworkFirst',
          options: {
            cacheName: 'cutbg-pages',
            networkTimeoutSeconds: 4,
            expiration: { maxEntries: 60, maxAgeSeconds: 60 * 60 * 24 * 30 },
            cacheableResponse: { statuses: [200] },
          },
        },
        {
          urlPattern: /\/_nuxt\/[^?]+\.(?:m?js|css)(?:\?.*)?$/,
          handler: 'CacheFirst',
          options: {
            cacheName: 'cutbg-chunks',
            expiration: { maxEntries: 300, maxAgeSeconds: 60 * 60 * 24 * 90 },
            cacheableResponse: { statuses: [200] },
          },
        },
        // Модель обрезки фона (~44 МБ + wasm ORT 12 МБ), с 23.11.2026 — со своего домена
        // (/bg-model/<версия>/, раньше CDN imgly). В HTTP-кеше мобильный браузер такие файлы
        // легко выкидывает, и вернувшийся человек качал их заново. В пути версия пакета,
        // куски названы sha256 — файлы неизменны, CacheFirst безопасен.
        {
          urlPattern: ({ url, sameOrigin }) => sameOrigin && url.pathname.startsWith('/bg-model/'),
          handler: 'CacheFirst',
          options: {
            cacheName: 'cutbg-bg-model',
            expiration: { maxEntries: 200, maxAgeSeconds: 60 * 60 * 24 * 365 },
            cacheableResponse: { statuses: [200] },
          },
        },
      ],
      // Не отдаём навигацию из кеша: сайт пререндеренный, отдавать шелл главной
      // на каждый переход незачем. Из-за этого перехвата новые страницы отдавали
      // 404 у вернувшихся посетителей, а 308 с голого домена не срабатывал —
      // запрос до сети просто не доходил.
      navigateFallbackDenylist: [/.*/],
      // Снимает SW с неканонических доменов, см. public/sw-guard.js.
      // sw-share.js — приём файлов из «Поделиться» (share_target), см. внутри.
      // Оба файла исключены из apex→www редиректа в vercel.json: importScripts в SW
      // не идёт по редиректам, и установка SW на голом домене упала бы.
      importScripts: ['/sw-guard.js', '/sw-share.js'],
    },
    devOptions: { enabled: false },
  },

  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      // Ставим тему до первого пейнта, чтобы не мигало светлым.
      script: [
        {
          innerHTML:
            "(function(){try{var t=localStorage.getItem('theme');if(t!=='light'&&t!=='dark'){t=window.matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light'}document.documentElement.dataset.theme=t}catch(e){document.documentElement.dataset.theme='light'}})()",
          tagPosition: 'head',
        },
        // remove.bg закрылся? Тексты «закрывается / закрылся» переключаются по дате без пересборки
        // (см. REMOVE_BG_CLOSE_AT в utils/alternatives.ts).
        {
          innerHTML: `if(Date.now()>=${Date.parse(REMOVE_BG_CLOSE_AT)})document.documentElement.setAttribute('data-rbg-closed','')`,
          tagPosition: 'head',
        },
        // Свой Umami (без cookies, /opt/umami на VPS). data-domains — не считать превью/локалку.
        {
          src: 'https://stats.babyfooddiary.com/s.js',
          defer: true,
          'data-website-id': 'bda346db-89f6-44cc-a2a6-8ab9566776fa',
          'data-domains': 'www.cutbg.org,cutbg.org',
          // Просмотры шлёт plugins/analytics.client.ts: автоподсчёт Umami давал 3 просмотра на загрузку
          // с ?utm_… (Nuxt повторяет replaceState при гидрации).
          'data-auto-track': 'false',
        },
      ],
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'msvalidate.01', content: 'F1D595D6C9E51FBCD32D16E50F43E7B3' },
        { name: 'yandex-verification', content: '585c0f957e7ff7ec' },
        // second Yandex Webmaster account (2026-11-27); the old code stays so neither loses access
        { name: 'yandex-verification', content: 'bcaacb78b2389457', key: 'yandex-verification-2' },
      ],
      link: [
        { rel: 'icon', href: '/favicon.ico', sizes: '48x48' },
        { rel: 'icon', href: '/favicon.svg', type: 'image/svg+xml' },
        { rel: 'manifest', href: '/manifest.webmanifest' },
        { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
      ],
    },
  },
})
