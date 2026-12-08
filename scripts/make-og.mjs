import { chromium } from '@playwright/test'
import { readFileSync } from 'node:fs'
import { mkdirSync } from 'node:fs'
import { OG_PAGES, OG_LOCALES, ogFile } from '../utils/og.ts'

// Превью для соцсетей (og:image / twitter:image) в стиле «Верстака»: бумага, IBM Plex,
// знак-клетка, один акцент. Шрифты встраиваем data-URI — setContent не видит /fonts.
// - public/og.png — общая карточка сайта;
// - public/og/<page>-<locale>.png — свои карточки страниц из OG_PAGES (utils/og.ts) на языках OG_LOCALES:
//   заголовок и подзаголовок — те же строки, что на самой странице (i18n/locales/<locale>.json).
// Запуск: PW_EXECUTABLE=… node scripts/make-og.mjs [default|pages]   (без аргумента — всё)
const font = (f) => `data:font/woff2;base64,${readFileSync(`public/fonts/${f}`).toString('base64')}`
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

const STYLE = `
  @font-face { font-family: Plex; font-weight: 400 700; src: url(${font('plex-sans-latin.woff2')}) format('woff2'); }
  @font-face { font-family: Plex; font-weight: 400 700; src: url(${font('plex-sans-latin-ext.woff2')}) format('woff2');
    unicode-range: U+0100-02AF, U+0304, U+0308, U+0329, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C0, U+2113, U+2C60-2C7F, U+A720-A7FF; }
  @font-face { font-family: PlexMono; font-weight: 500; src: url(${font('plex-mono-latin.woff2')}) format('woff2'); }
  * { margin: 0; box-sizing: border-box; }
  body { width: 1200px; height: 630px; padding: 76px 84px; background: #f2efe8; color: #191a17;
    font-family: Plex, sans-serif; display: flex; flex-direction: column; justify-content: space-between; }
  .logo { display: flex; align-items: center; gap: 18px; font-family: Plex, sans-serif; font-size: 44px; font-weight: 600; letter-spacing: -1px; }
  .logo b { color: #b31763; font-weight: 600; }
  .mark { width: 56px; height: 56px; border-radius: 10px; overflow: hidden; display: grid;
    grid-template: 1fr 1fr / 1fr 1fr; box-shadow: inset 0 0 0 2px #e0dbd0; }
  .mark i:nth-child(1), .mark i:nth-child(4) { background: #b31763; } .mark i:nth-child(2), .mark i:nth-child(3) { background: #fbfaf7; }
  h1 { font-size: 66px; font-weight: 600; letter-spacing: -2px; line-height: 1.05; max-width: 960px; }
  .mono { font-family: PlexMono, monospace; font-weight: 500; font-size: 22px; letter-spacing: .08em; text-transform: uppercase; color: #6c6861; }
  .tools { margin-top: 26px; font-family: PlexMono, monospace; font-weight: 500; font-size: 21px; color: #67645b; white-space: nowrap; }
  /* карточки страниц */
  .eyebrow { margin-bottom: 18px; font-family: PlexMono, monospace; font-weight: 500; font-size: 22px; letter-spacing: .08em;
    text-transform: uppercase; color: #b31763; }
  .page h1 { font-size: 72px; max-width: 1000px; text-wrap: balance; }
  .sub { margin-top: 24px; font-size: 28px; line-height: 1.35; color: #4d4a44; max-width: 900px; text-wrap: pretty; }
  .url { font-family: PlexMono, monospace; font-weight: 500; font-size: 22px; letter-spacing: .04em; color: #6c6861; }
  /* нелатинские языки: IBM Plex у нас только latin/cyrillic — системные шрифты с той же жирностью */
  :lang(ja) body { font-family: "Hiragino Sans", "Hiragino Kaku Gothic ProN", sans-serif; }
  :lang(th) body { font-family: Thonburi, "Sukhumvit Set", sans-serif; }
  :lang(vi) body { font-family: -apple-system, "Helvetica Neue", sans-serif; }
  :lang(ja) .page h1, :lang(th) .page h1, :lang(vi) .page h1 { letter-spacing: 0; line-height: 1.2; }
  :lang(ja) .page h1 { word-break: auto-phrase; }
  :lang(ja) .eyebrow, :lang(th) .eyebrow, :lang(vi) .eyebrow { font-family: inherit; font-weight: 600; font-size: 24px; letter-spacing: .02em; }
`
const LOGO = `<div class="logo"><span class="mark"><i></i><i></i><i></i><i></i></span><span>cut<b>bg</b></span></div>`
const doc = (lang, body, cls = '') =>
  `<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><style>${STYLE}</style></head><body class="${cls}">${body}</body></html>`

const DEFAULT = doc('en', `${LOGO}
  <div>
    <h1>Image &amp; PDF tools that never upload your files</h1>
    <p class="tools">Remove background · Compress to 100 KB · HEIC → JPG · Resize · Merge PDF</p>
  </div>
  <p class="mono">Free · No sign-up · No watermark · 17 languages</p>`)

// строка из i18n/locales/<locale>.json по пути с точками; {competitor} и т.п. — из vars
const msg = (locale, key, vars = {}) => {
  const j = JSON.parse(readFileSync(`i18n/locales/${locale}.json`, 'utf8'))
  const s = key.split('.').reduce((o, k) => o?.[k], j)
  if (typeof s !== 'string') throw new Error(`${locale}: no ${key}`)
  return s.replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? `{${k}}`)
}

const pageCard = (page, locale) => {
  const { eyebrow, h1, sub, vars } = OG_PAGES[page]
  const line = (k) => (k ? msg(locale, k, vars) : '')
  return doc(locale, `${LOGO}
  <div>
    ${eyebrow ? `<p class="eyebrow">${esc(line(eyebrow))}</p>` : ''}
    <h1>${esc(line(h1))}</h1>
    ${sub ? `<p class="sub">${esc(line(sub))}</p>` : ''}
  </div>
  <p class="url">www.cutbg.org</p>`, 'page')
}

const what = process.argv[2]
const browser = await chromium.launch(process.env.PW_EXECUTABLE ? { executablePath: process.env.PW_EXECUTABLE } : {})
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } })
const shoot = async (html, path) => {
  await page.setContent(html)
  await page.evaluate(() => document.fonts.ready)
  await page.screenshot({ path })
  console.log(`✅ ${path}`)
}
if (!what || what === 'default') await shoot(DEFAULT, 'public/og.png')
if (!what || what === 'pages') {
  mkdirSync('public/og', { recursive: true })
  for (const p of Object.keys(OG_PAGES)) for (const l of OG_LOCALES) await shoot(pageCard(p, l), `public${ogFile(p, l)}`)
}
await browser.close()
