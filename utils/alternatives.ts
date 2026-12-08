// «Free alternative to <competitor>» страницы — высокоинтентный конверсионный трафик.
// Каждая = уникальный контент + честное сравнение + CTA на наш тул. Английский здесь — источник; переводы в ui.site.alts.<slug> (см. useLocalizedAlternative).
export interface AltRow {
  label: string
  cutbg: string // значение для cutbg
  them: string // значение для конкурента
  // Значение после даты события (remove.bg закрылся 1.12.2026): в HTML оба, выбирает CSS по дате.
  themClosed?: string
  good: boolean // выигрываем ли мы по этой строке (для галочки)
}

// Оговорка внизу каждой страницы сравнения: чужой бренд — только как название, без связи с нами.
export const altNotice = (competitor: string) =>
  `${competitor} is a trademark of its owner. cutbg is not affiliated with or endorsed by ${competitor}. This comparison is based on publicly available information and may change.`

export interface Alternative {
  slug: string
  competitor: string // отображаемое имя
  keyword: string // целевой ключ
  tool: string // наш основной тул (slug) для CTA
  toolLabel: string
  intro: string // уникальный вводный абзац
  // Вступление после даты события (remove.bg закрылся 1.12.2026): в HTML оба, выбирает CSS по дате.
  introClosed?: string
  competitorClosed?: string // заголовок колонки после даты события
  notice?: string // своя строка-оговорка; по умолчанию altNotice(competitor)
  rows: AltRow[]
  whyUs: string[] // почему cutbg
  theyWin: string // честно: где конкурент лучше
  faq: { q: string; a: string }[]
  // Свои title/description для en (Google индексирует alternatives только на en), когда
  // у запроса есть повод сильнее шаблонного «Free X alternative».
  metaTitle?: string
  metaDesc?: string
}

// remove.bg закрывается как отдельный сайт 1.12.2026, 9:00 CET (их FAQ, проверено 13.11.2026).
// Видимый текст (баннер, вступление, гайд) переключается без пересборки: в HTML лежат оба
// варианта (.rbg-open / .rbg-closed), а инлайн-скрипт в <head> (nuxt.config) до первой
// отрисовки ставит <html data-rbg-closed> — CSS в main.css прячет лишний, сдвига нет.
export const REMOVE_BG_CLOSE_AT = '2026-12-01T08:00:00Z'
// Время сборки — только для <title>/description (их скриптом не поменять): после 1.12 нужна
// пересборка (weekly-article на паузе, сама она не случится).
export const REMOVE_BG_CLOSED = Date.now() >= Date.parse(REMOVE_BG_CLOSE_AT)

const YES = 'Yes'
const NO = 'No'

export const alternatives: Alternative[] = [
  {
    slug: 'remove-bg',
    competitor: 'remove.bg',
    competitorClosed: 'remove.bg (closed)',
    metaTitle: REMOVE_BG_CLOSED
      ? 'remove.bg Has Shut Down — Free Alternative, No Upload'
      : 'remove.bg Shuts Down Dec 1, 2026 — Free Alternative',
    metaDesc: REMOVE_BG_CLOSED
      ? 'remove.bg closed as a standalone site on December 1, 2026 and moved to Canva. Free alternative: AI background removal in your browser, no upload, no account, up to 16 MP.'
      : 'remove.bg closes as a standalone site on December 1, 2026 and moves to Canva. Free alternative: AI background removal in your browser, no upload, no account, up to 16 MP.',
    keyword: 'remove.bg alternative',
    tool: 'remove-background',
    toolLabel: 'Remove Background',
    intro:
      'remove.bg popularised one-click background removal, but its free website output is capped at 0.25 megapixels (about 625 × 400), and the standalone site and self-service API close on 1 December 2026 as the service moves into Canva. cutbg runs an AI cutout entirely in your browser: up to 16 megapixels, free, with no upload, no sign-up and no credits.',
    introClosed:
      'remove.bg popularised one-click background removal, but its free website output was capped at 0.25 megapixels (about 625 × 400), and the standalone site and self-service API closed on 1 December 2026 as the service moved into Canva. cutbg runs an AI cutout entirely in your browser: up to 16 megapixels, free, with no upload, no sign-up and no credits.',
    rows: [
      { label: 'Price', cutbg: 'Free, unlimited', them: 'Free up to 0.25 MP, paid credits above', themClosed: 'Site closed; background removal moved into Canva (Pro plan)', good: true },
      { label: 'Output resolution', cutbg: 'Up to 16 MP, free', them: '0.25 MP free, up to 50 MP paid', themClosed: 'Depends on your Canva plan', good: true },
      { label: 'Files uploaded to a server', cutbg: 'No — runs in your browser', them: 'Yes', themClosed: 'Yes, to Canva', good: true },
      { label: 'Sign-up required', cutbg: NO, them: 'For credits, API and apps', themClosed: 'A Canva account', good: true },
      { label: 'Set a custom background', cutbg: YES, them: YES, themClosed: 'In the Canva editor', good: false },
      { label: 'API for developers', cutbg: NO, them: 'Until 1 Dec 2026, then via Leonardo.Ai', themClosed: 'Via Leonardo.Ai', good: false },
    ],
    whyUs: [
      'Cutouts up to 16 megapixels for free, with no credit system',
      'Your photo never leaves your device — the model runs locally',
      'No account, no watermark, no daily limit',
      'Pick a transparent, white, black or custom background right after',
    ],
    theyWin:
      'Paid remove.bg goes up to 50 megapixels (cutbg scales anything above 16 MP down) and has bulk processing and an API. From 1 December 2026 those live on in Canva (bulk removal) and Leonardo.Ai (API) — for automated, server-side processing at scale, those are the better fit.',
    faq: [
      { q: 'Is cutbg really free for high-resolution images?', a: 'Yes. There are no credits: the cutout comes back at your image\'s full size up to 16 megapixels and 4096 px on the long side; larger photos are scaled down to that, free. remove.bg\'s free output is 0.25 MP.' },
      { q: 'Does cutbg upload my photo like remove.bg does?', a: 'No. The background-removal model runs entirely in your browser, so the image never leaves your device.' },
    ],
  },
  {
    slug: 'tinypng',
    competitor: 'TinyPNG',
    keyword: 'tinypng alternative',
    tool: 'compress-image',
    toolLabel: 'Compress Image',
    intro:
      'TinyPNG is the go-to for shrinking PNG and JPG files, but it uploads your images to its servers and the free web tool limits you to 20 images and 5 MB each. cutbg compresses in your browser with no upload, no count limit, and lets you target an exact file size like 100 KB.',
    rows: [
      { label: 'Price', cutbg: 'Free, unlimited', them: 'Free up to 20 files / 5 MB each', good: true },
      { label: 'Files uploaded to a server', cutbg: 'No — runs in your browser', them: 'Yes, kept up to 48 hours', good: true },
      { label: 'Compress to an exact target size', cutbg: YES, them: NO, good: true },
      { label: 'Batch compression', cutbg: YES, them: '20 images at a time on free web tool', good: true },
      { label: 'Sign-up required', cutbg: NO, them: 'For API / higher limits', good: true },
      { label: 'API & CMS plugins', cutbg: NO, them: YES, good: false },
    ],
    whyUs: [
      'No 20-image or 5 MB limit — compress as many as you like',
      'Aim for an exact size (10 KB … 5 MB) to fit any upload cap',
      'Images are compressed locally and never uploaded',
      'Free, no account, no watermark',
    ],
    theyWin:
      'TinyPNG turns PNGs into 8-bit palette images (256 colors), a harder squeeze for logos and flat graphics than cutbg\'s PNG mode, which keeps thousands of colors at the default setting; it also outputs AVIF and JPEG XL. Its API (500 free compressions a month) and official WordPress plugin suit automated build steps and websites better than a browser tool.',
    faq: [
      { q: 'Can cutbg compress to a specific KB size like TinyPNG?', a: 'Yes — cutbg has dedicated pages to compress to 100 KB, 200 KB, 1 MB and more, which TinyPNG\'s free tool does not offer.' },
      { q: 'Are there upload limits like TinyPNG\'s 20 files?', a: 'No. Because compression runs in your browser, there is no per-batch file or size cap.' },
    ],
  },
  {
    slug: 'ilovepdf',
    competitor: 'iLovePDF',
    keyword: 'ilovepdf alternative',
    tool: 'merge-pdf',
    toolLabel: 'PDF tools',
    intro:
      'iLovePDF is a full PDF suite, but every task uploads your document to its servers, and the free plan caps each task (25 files per merge, for example) and keeps OCR for Premium. For the common jobs — merging, splitting, compressing, signing and converting PDFs to images — cutbg works entirely in your browser, so sensitive documents never leave your device.',
    rows: [
      { label: 'Price', cutbg: 'Free, unlimited', them: 'Free with caps, Premium from $4/month', good: true },
      { label: 'Files uploaded to a server', cutbg: 'No — runs in your browser', them: 'Yes, deleted within 2 hours', good: true },
      { label: 'Merge / split / PDF↔image', cutbg: YES, them: YES, good: false },
      { label: 'Sign-up required', cutbg: NO, them: 'No for free tools; limits depend on account', good: false },
      { label: 'Free-tier caps', cutbg: 'None (your device\'s memory)', them: 'Per task, e.g. 25 files / 100 MB per merge', good: true },
      { label: 'OCR & PDF-to-Word', cutbg: 'Not offered', them: 'Yes (OCR is Premium)', good: false },
    ],
    whyUs: [
      'Merge, split and convert PDFs without uploading them — real privacy for contracts, IDs and statements',
      'No daily task limit and no account',
      'Free, with no watermark on the output',
      'Once the page has loaded, the work needs no connection — try it in airplane mode',
    ],
    theyWin:
      'iLovePDF is a far broader suite — PDF to Word/Excel/PowerPoint, OCR, redaction, PDF/A, e-signatures through iLoveSign and desktop and mobile apps. If you need an editable Word file out of a PDF or searchable text out of a scan, it does what cutbg cannot.',
    faq: [
      { q: 'Is cutbg a private alternative to iLovePDF?', a: 'Yes — the PDF tasks it supports run entirely in your browser, so your documents are never uploaded, unlike iLovePDF.' },
      { q: 'Which PDF tools does cutbg have?', a: 'Merge, split, compress, rotate and sign PDFs, delete pages, add page numbers, PDF to JPG/PNG, and JPG or other images to PDF — all free and client-side.' },
    ],
  },
  {
    slug: 'smallpdf',
    competitor: 'Smallpdf',
    keyword: 'smallpdf alternative',
    tool: 'split-pdf',
    toolLabel: 'PDF tools',
    intro:
      'Smallpdf is polished, but its free plan puts a daily download limit on most tools and every file goes to its servers. cutbg handles the everyday PDF jobs — split, merge, compress, sign and PDF-to-image — in your browser with no daily limit and nothing uploaded.',
    rows: [
      { label: 'Price', cutbg: 'Free, unlimited', them: 'Free with daily limits, paid Pro', good: true },
      { label: 'Files uploaded to a server', cutbg: 'No — runs in your browser', them: 'Yes, deleted after 1 hour', good: true },
      { label: 'Daily task limit', cutbg: 'None', them: 'Daily download limit on free', good: true },
      { label: 'Sign-up required', cutbg: NO, them: 'For the Pro trial and storage', good: true },
      { label: 'Split / merge / PDF↔image', cutbg: YES, them: YES, good: false },
      { label: 'OCR, compression, e-sign', cutbg: 'Compression and drawn signature; no OCR', them: 'Yes (strong compression is Pro)', good: false },
    ],
    whyUs: [
      'No daily download wall — use it as much as you want',
      'Documents are processed locally and never uploaded',
      'Free, no account, no watermark',
      'Fast — no upload/download round-trip to a server',
    ],
    theyWin:
      'Smallpdf has OCR, text editing inside a PDF, Office conversions, strong compression, signature requests through Sign.com and cloud storage. For those features and heavy document conversion, its paid plan is more complete.',
    faq: [
      { q: 'Does cutbg have Smallpdf\'s daily limit?', a: 'No. Because everything runs in your browser, there is no per-day task cap.' },
      { q: 'Is my PDF uploaded like on Smallpdf?', a: 'No — the PDF is processed on your device and never sent to a server.' },
    ],
  },
  {
    slug: 'iloveimg',
    competitor: 'iLoveIMG',
    keyword: 'iloveimg alternative',
    tool: 'convert-image',
    toolLabel: 'image tools',
    intro:
      'iLoveIMG bundles resize, compress, crop and convert, but it uploads your images and caps the free plan (30 images per batch, 6 MB per photo for background removal). cutbg offers the same everyday image tools — plus metadata removal, an EXIF viewer and PDF tools — running fully in your browser with no upload and no sign-up.',
    rows: [
      { label: 'Price', cutbg: 'Free, unlimited', them: 'Free with caps, Premium from $4/month', good: true },
      { label: 'Files uploaded to a server', cutbg: 'No — runs in your browser', them: 'Yes, deleted within 2 hours', good: true },
      { label: 'Resize / compress / crop / convert', cutbg: YES, them: YES, good: false },
      { label: 'Background removal', cutbg: 'Yes, no file-size cap', them: 'Yes, 6 MB per file', good: true },
      { label: 'Sign-up required', cutbg: NO, them: 'No for free tools; limits depend on account', good: false },
      { label: 'Number of tools', cutbg: '27 (image + PDF)', them: '13 image tools', good: true },
    ],
    whyUs: [
      'The same core tools plus background removal, metadata removal and PDF tools',
      'Nothing is uploaded — every tool runs on your device',
      'Free, no account, no watermark, no daily limit',
      '27 image and PDF tools in one place, all client-side',
    ],
    theyWin:
      'iLoveIMG has tools cutbg lacks: an AI upscaler, a photo editor, a meme generator and HTML to image. It imports from Google Drive and Dropbox, and Premium raises batches from 30 to 120 images per task.',
    faq: [
      { q: 'Is cutbg a free alternative to iLoveIMG?', a: 'Yes — it covers resize, compress, crop, convert and more, free and without uploading your images.' },
      { q: 'Does cutbg do background removal like iLoveIMG?', a: 'Yes, free — the cutout runs in your browser, with no 6 MB file limit. Photos above 16 megapixels are scaled down to that size first.' },
    ],
  },
]

export const getAlternative = (slug: string) => alternatives.find((a) => a.slug === slug)
