import { tools } from './tools'
import { compressPresets, resizePresets } from './presets'

// Какие страницы отдаём в индекс. Молодому домену Google выделяет крохотный бюджет
// обхода: на 1700 шаблонных страниц (17 языков × тулы/пресеты/блог) он за месяц
// дошёл до единиц и почти всё пометил «просканировано, не проиндексировано».
// Поэтому в индекс — только сильное ядро (~200 страниц), остальное живёт для
// людей, но с noindex и без sitemap/hreflang (см. app.vue и server/plugins).
//
// en — всё. Плюс языки, откуда реально идёт трафик (GSC: Индонезия, Вьетнам,
// Таиланд), и там только главная, тулы и пресеты с подтверждённым спросом.
// ja — по данным Bing (29.10.2026): второй язык по показам, /ja/remove-background — топ-3 страница сайта.
// 23.11.2026 пересмотр по 16 мес. GSC + GA + Bing: ja (GA 43 польз., 8 запускали тул), th (19/10),
// id (больше всех неанглийских кликов Google, 14), vi (613 показов, 7 кликов). hi не добавлен:
// 0 кликов Google, 0 с вовлечённости в GA — индийцы пользуются английскими страницами.
// Остальные 12 языков закрыты целиком, включая точечные страницы (INDEXED_EXTRA — только эти 4 языка).
export const INDEXED_LOCALES = ['id', 'vi', 'th', 'ja']

// Точечные страницы сверх ядра (`<locale>/<path>`): то, что по gsc-report уже стоит у Google
// в топ-12 без индексации. Добавлять по одной и смотреть 3–4 недели.
// 07.11.2026: статья про 100 КБ на vi (65 показов, поз. 8.3) и hi (114 показов, поз. 12.2).
// 12.11.2026: GSC за 12 мес. — все закрытые страницы со средней позицией ≤ 20 и ≥ 15 показами
// (25 шт.; английское ядро за год — поз. 40–70, живой спрос оказался в этом хвосте).
// Сравнить с выгрузкой 12.11 в начале декабря; что не пошло — убрать.
// 23.11.2026: убраны страницы удалённых пресетов и пар конвертации (их URL теперь 301).
// fr/blog/compress-image-to-100kb убран в тот же день: живая проверка GSC — «ложная 404» (страница в
// порядке, Google считает её дублем пресета /fr/compress-image-to-100kb, который и так в ядре).
export const INDEXED_EXTRA = [
  'vi/blog/compress-image-to-100kb',
  'th/blog/how-to-remove-background-from-a-signature', 'id/blog/how-to-remove-background-from-a-signature',
  'th/blog/how-to-compress-images-for-email',
  'id/blog/resize-image-1200x627', 'id/blog/combine-images-into-one-pdf',
]

// Все префиксы локалей (en — без префикса). Держать в синхроне с nuxt.config i18n.locales.
const PREFIXES = ['es', 'pt', 'fr', 'de', 'it', 'ru', 'tr', 'id', 'hi', 'ja', 'pl', 'nl', 'vi', 'th', 'ko', 'zh']

// На INDEXED_LOCALES — главная, все тулы и все оставшиеся пресеты: у каждого есть гайд на этом
// языке (проверяет tests/unit/indexing.spec.ts — без своего текста страница в индекс не идёт).
export const LOCALIZED_INDEXABLE = new Set([
  ...tools.filter((t) => t.status === 'live').map((t) => t.slug),
  ...compressPresets.map((p) => `compress-image-to-${p.slug}`),
  ...resizePresets.map((p) => `resize-image-${p.slug}`),
])

// '/id/compress-image/' → { locale: 'id', rest: 'compress-image' }; принимает и абсолютные URL.
export function splitLocalePath(input: string): { locale: string; rest: string } {
  const path = input.replace(/^https?:\/\/[^/]+/, '').replace(/[?#].*$/, '')
  const parts = path.split('/').filter(Boolean)
  if (parts.length && PREFIXES.includes(parts[0])) return { locale: parts[0], rest: parts.slice(1).join('/') }
  return { locale: 'en', rest: parts.join('/') }
}

// Английские пресеты и пары конвертации, которые отдаём Google. Остальные — шаблонные клоны
// (у «сжать до 200 КБ» и «до 300 КБ» 70–83% текста совпадает), а такие пачки Google считает
// doorway-страницами и снижает доверие ко всему сайту (13.11.2026, см. CLAUDE.md «SEO»).
// В индексе — только варианты со своим гайдом (content/guides) или с показами в GSC.
// Для Bing (meta robots не трогаем) они все остаются.
export const EN_INDEXED_VARIANTS = new Set([
  'compress-image-to-100kb', 'compress-image-to-250kb', 'compress-image-to-2mb', 'compress-image-to-5mb',
  'resize-image-4k', 'resize-image-1920x1080', 'resize-image-passport-photo',
  'resize-image-linkedin-post',
  // 23.11.2026: после чистки у каждого оставшегося пресета есть свой гайд.
  'compress-image-to-10kb', 'compress-image-to-20kb', 'compress-image-to-1mb',
  'resize-image-instagram-post', 'resize-image-instagram-story', 'resize-image-whatsapp-dp',
  'resize-image-512x512', 'resize-image-3x4-cm', 'resize-image-4x6-cm',
])
const VARIANT = /^(compress-image-to-|resize-image-|convert\/)/

// 10.12.2026: для Google — только эти 20 страниц (топ по живым посетителям Umami за 60 дней + /about).
// Остальные ~200 из ядра Google обходил после ручного запроса и всё равно не брал («просканировано,
// не проиндексировано» по всему сайту). Bing это не касается: sitemap и hreflang для него — по isIndexable.
export const GOOGLE_INDEXED = new Set([
  '', 'qr-code-generator', 'remove-background', 'th/remove-background', 'ja/remove-background', 'ja',
  'compress-image', 'th/compress-image-to-2mb', 'th/compress-image-to-5mb', 'id/compress-image-to-1mb', 'id/compress-image',
  'compress-image-to-20kb', 'resize-image', 'resize-image-4k', 'resize-image-4x6-cm', 'id/resize-image-4x6-cm',
  'crop-image', 'blog/crop-photo-without-losing-quality', 'blog/1080-size-explained', 'about',
])

export function isGoogleIndexable(input: string): boolean {
  const { locale, rest } = splitLocalePath(input)
  return GOOGLE_INDEXED.has(locale === 'en' ? rest : rest ? `${locale}/${rest}` : locale)
}

export function isIndexable(input: string): boolean {
  const { locale, rest } = splitLocalePath(input)
  if (rest === 'share') return false
  // /donate (перенесён с QRafty 30.11.2026) — четыре адреса кошельков, искать тут нечего: в индекс не отдаём.
  if (rest === 'donate') return false
  if (locale === 'en') return !VARIANT.test(rest) || EN_INDEXED_VARIANTS.has(rest)
  if (INDEXED_EXTRA.includes(`${locale}/${rest}`)) return true
  if (!INDEXED_LOCALES.includes(locale)) return false
  return rest === '' || LOCALIZED_INDEXABLE.has(rest)
}
