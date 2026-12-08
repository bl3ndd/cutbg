// Свои картинки для соцсетей (og:image / twitter:image) у отдельных страниц; у остальных — общая /og.png.
// Ключ — путь страницы без префикса локали. Строки — ключи i18n/locales/<locale>.json, те же, что
// показывает сама страница: картинку рисует scripts/make-og.mjs → public/og/<file>-<locale>.png.
export const OG_PAGES: Record<string, { file: string; h1: string; sub?: string; eyebrow?: string; vars?: Record<string, string> }> = {
  'remove-background': { file: 'remove-background', h1: 'tools.remove-background.title', sub: 'tools.remove-background.sub' },
  // Карточки только про cutbg: чужие бренды на картинке не пишем. Страница сравнения делит карточку с тулом.
  'alternatives/remove-bg': { file: 'remove-background', h1: 'tools.remove-background.title', sub: 'tools.remove-background.sub' },
}

// en + языки, которые Google индексирует (utils/indexing.ts); на прочих — общая карточка
export const OG_LOCALES = ['en', 'ja', 'th', 'id', 'vi']

export const ogFile = (page: string, locale: string) => `/og/${OG_PAGES[page]!.file}-${locale}.png`

/** Путь картинки для страницы (slug без локали) на этом языке. */
export const ogImagePath = (slug: string, locale: string) =>
  OG_PAGES[slug] && OG_LOCALES.includes(locale) ? ogFile(slug, locale) : '/og.png'
