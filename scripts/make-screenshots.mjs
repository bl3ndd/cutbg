import { chromium, devices } from '@playwright/test'
import { mkdirSync, writeFileSync } from 'node:fs'

// Скриншоты для окна установки PWA (manifest.screenshots в nuxt.config.ts).
// Снимаем собранный сайт: `npm run generate && PORT=3220 node tests/serve.mjs`, потом
//   BASE=http://localhost:3220 PW_EXECUTABLE=… node scripts/make-screenshots.mjs
// Светлая тема, баннер куки закрыт. WebP кодирует сам Chromium (canvas.toDataURL) —
// так без лишних зависимостей, а PNG таких страниц весил бы в разы больше.
const BASE = process.env.BASE || 'http://localhost:3000'
const SHOTS = [
  // narrow: 360×780 CSS-пикселей × DPR 1.5 = 540×1170 — телефон, соотношение < 2.3 (лимит Chrome).
  { file: 'home-narrow', path: '/', narrow: true },
  { file: 'remove-bg-narrow', path: '/remove-background', narrow: true },
  { file: 'home-wide', path: '/', narrow: false },
]

const browser = await chromium.launch(process.env.PW_EXECUTABLE ? { executablePath: process.env.PW_EXECUTABLE } : {})
mkdirSync('public/screenshots', { recursive: true })
for (const s of SHOTS) {
  const ctx = await browser.newContext(
    s.narrow
      ? { ...devices['Pixel 5'], viewport: { width: 360, height: 780 }, deviceScaleFactor: 1.5, serviceWorkers: 'block' }
      : { viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1, serviceWorkers: 'block' },
  )
  await ctx.addInitScript(() => {
    localStorage.setItem('theme', 'light')
  })
  const page = await ctx.newPage()
  await page.goto(BASE + s.path, { waitUntil: 'networkidle' })
  await page.waitForTimeout(500)
  const png = await page.screenshot()
  const webp = await page.evaluate(async (b64) => {
    const img = new Image()
    img.src = `data:image/png;base64,${b64}`
    await img.decode()
    const c = document.createElement('canvas')
    c.width = img.naturalWidth
    c.height = img.naturalHeight
    c.getContext('2d').drawImage(img, 0, 0)
    return c.toDataURL('image/webp', 0.82).split(',')[1]
  }, png.toString('base64'))
  const buf = Buffer.from(webp, 'base64')
  writeFileSync(`public/screenshots/${s.file}.webp`, buf)
  console.log(`${s.file}.webp  ${Math.round(buf.length / 1024)} KB`)
  await ctx.close()
}
await browser.close()
