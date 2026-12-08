// Реестры intent/preset-страниц: каждый пресет = отдельная страница × 17 языков.
// 23.11.2026 оставлены только пресеты с реальным спросом: ≥ 2 действий живых людей за 16 мес.
// (клики GSC/Bing + запуски тула в GA), либо 1 действие и топ подсказок Google по запросу.
// Удалённые 301-редиректят на свой тул (vercel.json, проверка — tests/unit/redirects.spec.ts).

// «compress image to 100kb» и т.п. → /compress-image-to-<slug>
export interface CompressPreset {
  slug: string // часть URL после compress-image-to-, напр. '100kb'
  kb: number // целевой размер в килобайтах
  label: string // '100 KB' — человекочитаемо
}

export const compressPresets: CompressPreset[] = [
  { slug: '10kb', kb: 10, label: '10 KB' },
  { slug: '20kb', kb: 20, label: '20 KB' },
  { slug: '100kb', kb: 100, label: '100 KB' },
  { slug: '250kb', kb: 250, label: '250 KB' },
  { slug: '1mb', kb: 1024, label: '1 MB' },
  { slug: '2mb', kb: 2048, label: '2 MB' },
  { slug: '5mb', kb: 5120, label: '5 MB' },
]

// Цель в байтах — в той единице, в которой пресет подписан, десятично: 100 KB =
// 100 000 B, 2 MB = 2 000 000 B. Раньше MB-пресеты целились в kb×1000 = 2 048 000,
// и форма, считающая 2 MB как 2 000 000, такой файл отвергала. Меньшее из двух
// толкований проходит и там, где MB = 1 048 576.
export const compressTargetBytes = (p: CompressPreset) => (p.kb >= 1024 ? (p.kb / 1024) * 1_000_000 : p.kb * 1000)

export const getCompressPreset = (slug: string) => compressPresets.find((p) => p.slug === slug)

// Число и единица отдельно: единицу берём из i18n (presetCompress.unitKB/unitMB),
// во французском это Ko/Mo, в русском КБ/МБ — так их и ищут («compresser image 100 ko»).
export const compressSizeParts = (p: CompressPreset): { n: number; unit: 'KB' | 'MB' } =>
  p.kb >= 1024 ? { n: p.kb / 1024, unit: 'MB' } : { n: p.kb, unit: 'KB' }

// «resize image for instagram / to 1920x1080» → /resize-image-<slug>
export interface ResizePreset {
  slug: string // часть URL после resize-image-, напр. '1080x1080' | 'instagram-post'
  w: number
  h: number
  name: string // короткий дескриптор: 'Instagram Post' | 'Full HD' (переопределяется presetNames.<slug> в i18n)
  // Физический размер фото для печати при 300 DPI. У таких страниц свои metaTitle/
  // metaDesc (presetResize.photo*) и имя из presetResize.photoName — ищут «pas foto 3x4»,
  // «ảnh thẻ 3x4», а не пиксели. Единица подписывается из i18n (см/мм/ซม.).
  phys?: { w: number; h: number; unit: 'cm' | 'mm' }
  // Лимит формы на размер файла, в десятичных КБ (как считают формы). Результат тогда
  // всегда JPEG и не больше лимита: паспорт/виза США (DS-160) — 600×600, JPEG, ≤ 240 КБ.
  maxKB?: number
}

// мм → px при 300 DPI (как считают фотоателье и формы заявок)
const mm300 = (mm: number) => Math.round((mm / 25.4) * 300)

export const resizePresets: ResizePreset[] = [
  { slug: 'instagram-post', w: 1080, h: 1080, name: 'Instagram Post' },
  { slug: 'instagram-story', w: 1080, h: 1920, name: 'Instagram Story' },
  { slug: '1920x1080', w: 1920, h: 1080, name: 'Full HD' },
  { slug: '512x512', w: 512, h: 512, name: 'Icon / Avatar' },
  { slug: 'linkedin-post', w: 1200, h: 627, name: 'LinkedIn Post' },
  { slug: 'passport-photo', w: 600, h: 600, name: 'Passport Photo', maxKB: 240 },
  { slug: 'whatsapp-dp', w: 500, h: 500, name: 'WhatsApp DP' },
  { slug: '4k', w: 3840, h: 2160, name: '4K' },
  // Фото на документы в физических единицах — частый формат в формах Индии,
  // Индонезии, Вьетнама (оттуда основной трафик). Без привязки к конкретным
  // ведомствам: требования у них меняются.
  { slug: '3x4-cm', w: mm300(30), h: mm300(40), name: '3x4 cm photo', phys: { w: 3, h: 4, unit: 'cm' } },
  { slug: '4x6-cm', w: mm300(40), h: mm300(60), name: '4x6 cm photo', phys: { w: 4, h: 6, unit: 'cm' } },
]

export const getResizePreset = (slug: string) => resizePresets.find((p) => p.slug === slug)
export const presetDims = (p: ResizePreset) => `${p.w} × ${p.h}`

// Витрина на главной (PopularPresets): пресеты с реальным спросом из Search Console
// (gsc-report, 07.10.2026). На индексацию не влияет (utils/indexing.ts). Пересматривать по свежему отчёту.
export const FEATURED_COMPRESS = ['250kb', '100kb', '20kb', '5mb', '2mb']
export const FEATURED_RESIZE = ['4k', '1920x1080', 'linkedin-post', 'instagram-post', '512x512', 'instagram-story', 'passport-photo']
