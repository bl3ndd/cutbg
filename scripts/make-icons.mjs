import { chromium } from '@playwright/test'
import { mkdirSync, writeFileSync } from 'node:fs'
import { ICONS } from '../utils/icons.ts'
import { categoryOf } from '../utils/tools.ts'
import { encodeIco } from '../utils/ico.ts'

// Все иконки сайта — знак «Верстака»: клетка прозрачности 2×2, та же, что в шапке
// (layouts/default.vue) и на холсте каждого тула. В иконке две клетки — акцент
// (--accent, #b31763), две — бумага (--surface): на 16px это читается как знак,
// а серая клетка из шапки на таком размере превратилась бы в пятно.
// Запуск: PW_EXECUTABLE=… node scripts/make-icons.mjs
const ACCENT = '#b31763'
const PAPER = '#fbfaf7'
const EDGE = '#e0dbd0'
const glyph = (name, px, sw = 2) =>
  `<svg width="${px}" height="${px}" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="${sw}"
  stroke-linecap="round" stroke-linejoin="round">${ICONS[name]}</svg>`

// Знак: radius — доля стороны (0 = квадрат), inset — поле вокруг клетки (для maskable),
// edge — тонкая рамка, чтобы бумажные клетки не терялись на белом фоне вкладки.
const mark = ({ size, radius = 0, inset = 0, edge = true }) => `<!doctype html>
<html><head><style>
  * { margin: 0; }
  html, body { width: ${size}px; height: ${size}px; background: transparent; }
  .b { width: ${size}px; height: ${size}px; border-radius: ${Math.round(size * radius)}px; overflow: hidden;
    background: ${inset ? PAPER : 'transparent'}; display: grid; place-items: center; }
  .g { width: ${size - 2 * inset}px; height: ${size - 2 * inset}px; display: grid; grid-template: 1fr 1fr / 1fr 1fr;
    border-radius: ${inset ? Math.round(size * 0.08) : Math.round(size * radius)}px; overflow: hidden;
    ${edge ? `box-shadow: inset 0 0 0 ${Math.max(1, Math.round(size / 48))}px ${EDGE};` : ''} }
  .a { background: ${ACCENT}; } .p { background: ${PAPER}; }
</style></head><body><div class="b"><div class="g"><i class="a"></i><i class="p"></i><i class="p"></i><i class="a"></i></div></div></body></html>`

// Ярлыки: белый глиф тула на цвете его категории (те же краски, что на главной).
const tile = ({ size, bg, name, glyphPart = 0.5 }) => `<!doctype html>
<html><head><style>
  * { margin: 0; }
  html, body { width: ${size}px; height: ${size}px; background: transparent; }
  .b { width: ${size}px; height: ${size}px; display: grid; place-items: center; background: ${bg}; }
  svg { display: block; }
</style></head><body><div class="b">${glyph(name, Math.round(size * glyphPart))}</div></body></html>`

// SVG-фавиконка — тот же знак, вектором.
const favSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><defs><clipPath id="r"><rect width="32" height="32" rx="7"/></clipPath></defs><g clip-path="url(#r)"><rect width="32" height="32" fill="${PAPER}"/><rect width="16" height="16" fill="${ACCENT}"/><rect x="16" y="16" width="16" height="16" fill="${ACCENT}"/></g><rect x=".5" y=".5" width="31" height="31" rx="6.5" fill="none" stroke="${EDGE}"/></svg>\n`

// Ярлыки манифеста (долгий тап по иконке на Android). Лаунчер сам кадрирует их
// в круг/сквиркл, поэтому плашка на весь квадрат, а глиф — в центральных ~50%.
// Цвет — категория тула (--cat-* в main.css, светлая тема).
export const SHORTCUTS = ['remove-background', 'compress-image', 'heic-to-jpg', 'merge-pdf']
const CAT = { background: '#3f3f39', crop: '#0d6274', convert: '#4a3a86', pdf: '#8a5f11', utilities: '#4b672d' }

const browser = await chromium.launch(process.env.PW_EXECUTABLE ? { executablePath: process.env.PW_EXECUTABLE } : {})
async function render(opts, path, html = mark) {
  const page = await browser.newPage({ viewport: { width: opts.size, height: opts.size } })
  await page.setContent(html(opts))
  const png = await page.screenshot({ path, omitBackground: true })
  await page.close()
  return png
}

// purpose any — скруглённая плашка на прозрачном фоне, как логотип.
await render({ size: 192, radius: 0.22 }, 'public/pwa-192x192.png')
await render({ size: 512, radius: 0.22 }, 'public/pwa-512x512.png')
// maskable — бумага в край, клетка в центральных ~56% (safe zone — круг 80%).
await render({ size: 512, inset: 112, edge: false }, 'public/pwa-maskable-512x512.png')
// iOS сам скругляет углы и заливает прозрачность чёрным → квадрат без альфы, клетка в край.
await render({ size: 180, edge: false }, 'public/apple-touch-icon.png')
writeFileSync('public/favicon.svg', favSvg)
// favicon.ico для старых клиентов и /favicon.ico, который запрашивают боты/браузеры
// сами. На 16px тонкий штрих расплывается — делаем его толще.
const ico = []
for (const size of [16, 32, 48]) {
  ico.push({ size, png: await render({ size, radius: size <= 16 ? 0.15 : 0.22 }) })
}
writeFileSync('public/favicon.ico', encodeIco(ico))

mkdirSync('public/shortcuts', { recursive: true })
for (const slug of SHORTCUTS) {
  await render({ size: 96, name: slug, bg: CAT[categoryOf(slug)] }, `public/shortcuts/${slug}.png`, tile)
}
await browser.close()
console.log('✅ favicon (svg+ico), pwa, maskable, apple-touch and shortcut icons written')
