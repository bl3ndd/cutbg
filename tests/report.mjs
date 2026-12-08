// Визуальный отчёт по тулам: прогоняет каждый тул на одной тест-карте, снимает
// скрин блока с результатом и вытаскивает сам выходной файл из a[download].
// Нужен, чтобы качество результата можно было оценить глазом — e2e проверяет
// только "файл появился", а не "файл нормальный".
//
// Запуск: npm run generate && node tests/report.mjs [outDir]
import { chromium } from 'playwright'
import { spawn } from 'node:child_process'
import { mkdir, writeFile } from 'node:fs/promises'
import { join } from 'node:path'

const OUT = process.argv[2] || 'test-results/report'
const PORT = Number(process.env.PORT) || 3000
const BASE = `http://localhost:${PORT}`

// Тест-карта рисуется в браузере на canvas: текст, резкие края, мелкая клетка и
// цветовые плашки. На градиенте из tests/fixture.ts артефакты не видны.
const TEST_CARD = (size) => {
  const c = document.createElement('canvas')
  c.width = c.height = size
  const x = c.getContext('2d')

  const g = x.createLinearGradient(0, 0, size, size)
  g.addColorStop(0, '#1e3a8a')
  g.addColorStop(0.5, '#0ea5e9')
  g.addColorStop(1, '#f0abfc')
  x.fillStyle = g
  x.fillRect(0, 0, size, size)

  // «объект» на контрастном фоне — для bg-removal и чтобы видеть кроп/поворот
  x.fillStyle = '#fb923c'
  x.beginPath()
  x.arc(size * 0.5, size * 0.42, size * 0.22, 0, Math.PI * 2)
  x.fill()
  x.fillStyle = '#0f172a'
  x.fillRect(size * 0.42, size * 0.6, size * 0.16, size * 0.28)

  // мелкая клетка — на ней сразу видно замыливание и ringing
  for (let i = 0; i < size; i += 4) {
    for (let j = 0; j < size * 0.16; j += 4) {
      x.fillStyle = ((i + j) / 4) % 2 ? '#ffffff' : '#000000'
      x.fillRect(i, j, 4, 4)
    }
  }

  // цветовые плашки — банды и сдвиг цвета
  const bars = ['#ff0000', '#00ff00', '#0000ff', '#ffff00', '#00ffff', '#ff00ff', '#ffffff', '#808080']
  bars.forEach((col, i) => {
    x.fillStyle = col
    x.fillRect((size / bars.length) * i, size * 0.88, size / bars.length, size * 0.12)
  })

  // текст трёх кеглей — мелкий первым разваливается от пережатия
  x.fillStyle = '#ffffff'
  x.strokeStyle = '#000000'
  x.lineWidth = 3
  ;[
    [28, size * 0.3, 'cutbg QA 0123'],
    [16, size * 0.36, 'sharp edges & fine text'],
    [11, size * 0.41, 'the quick brown fox jumps over 9 lazy dogs'],
  ].forEach(([px, y, text]) => {
    x.font = `600 ${px}px system-ui, sans-serif`
    x.strokeText(text, size * 0.06, y)
    x.fillText(text, size * 0.06, y)
  })

  return c.toDataURL('image/png')
}

// Тулы, где картинка на входе и картинка на выходе — тут отчёт показывает
// вход и выход рядом. trigger — кнопка, без которой результат не появится.
const IMAGE_TOOLS = [
  { slug: 'compress-image' },
  { slug: 'convert-image' },
  { slug: 'resize-image', trigger: /^resize$/i },
  { slug: 'crop-image', trigger: /^crop$/i },
  { slug: 'rotate-image' },
  { slug: 'circle-crop' },
  { slug: 'pixelate-image', trigger: /^apply$/i },
  { slug: 'watermark-image', trigger: /^download$/i },
  { slug: 'remove-metadata' },
  { slug: 'favicon-generator' },
  { slug: 'instagram-grid', trigger: /^split$/i },
  { slug: 'remove-background', timeout: 180000 },
]

// Результат не картинка (PDF или текст) — показываем только скрин.
// expectText: тулы без скачивания, ждём появления самого результата на странице.
const OTHER_TOOLS = [
  { slug: 'image-to-pdf' },
  { slug: 'exif-viewer', expectText: /640 × 640/ },
  // результат лежит в value у textarea, а не в тексте — getByText его не видит
  { slug: 'image-to-base64', expectValue: ['textarea', /^data:image\//] },
  { slug: 'color-picker', expectText: /#[0-9a-f]{6}/i },
]

async function dataUrlOf(page, selector) {
  const href = await page.locator(selector).first().getAttribute('href')
  if (!href) return null
  return page.evaluate(async (u) => {
    const blob = await (await fetch(u)).blob()
    if (blob.size > 6_000_000) return null // не тащим гигантские файлы в отчёт
    return new Promise((res) => {
      const fr = new FileReader()
      fr.onload = () => res(fr.result)
      fr.readAsDataURL(blob)
    })
  }, href)
}

async function runTool(page, { slug, trigger, expectText, expectValue, timeout = 30000 }, inputBuf) {
  const started = Date.now()
  const errors = []
  page.on('pageerror', (e) => errors.push(e.message))

  await page.goto(`${BASE}/${slug}`, { waitUntil: 'domcontentloaded' })
  await page.setInputFiles('input[type=file]', { name: 'card.png', mimeType: 'image/png', buffer: inputBuf })
  if (trigger) await page.getByRole('button', { name: trigger }).click()

  let output = null
  let status = 'ok'
  if (expectText || expectValue) {
    // Тул не отдаёт файл — ждём, что результат появился на странице.
    try {
      if (expectValue) {
        const [sel, re] = expectValue
        await page.waitForFunction(
          ([s, src]) => new RegExp(src).test(document.querySelector(s)?.value || ''),
          [sel, re.source],
          { timeout: 20000 },
        )
      } else {
        await page.getByText(expectText).first().waitFor({ state: 'visible', timeout: 20000 })
      }
    } catch {
      status = 'no-result'
    }
  } else {
    try {
      await page.locator('a[download]').first().waitFor({ state: 'visible', timeout })
      output = await dataUrlOf(page, 'a[download]')
    } catch {
      status = 'no-download'
    }
  }

  const redText = await page.locator('p.error').allTextContents()
  if (redText.length) status = 'error'

  // JPEG: скрин нужен для проверки вёрстки, не пикселей — PNG раздувал отчёт в разы.
  const shot = await page.screenshot({ fullPage: false, type: 'jpeg', quality: 72 })
  return {
    slug,
    status,
    ms: Date.now() - started,
    output,
    errors: [...errors, ...redText],
    shot: `data:image/jpeg;base64,${shot.toString('base64')}`,
  }
}

const server = spawn('node', ['tests/serve.mjs'], { stdio: 'ignore', env: { ...process.env, PORT: String(PORT) } })
await new Promise((r) => setTimeout(r, 800))

const browser = await chromium.launch(process.env.PW_EXECUTABLE ? { executablePath: process.env.PW_EXECUTABLE } : {})
const page = await browser.newPage({ viewport: { width: 1280, height: 900 } })

// Рисуем тест-карту в браузере и забираем как Buffer.
await page.goto(`${BASE}/`, { waitUntil: 'domcontentloaded' })
const cardUrl = await page.evaluate(TEST_CARD, 640)
const inputBuf = Buffer.from(cardUrl.split(',')[1], 'base64')

const results = []
for (const tool of [...IMAGE_TOOLS, ...OTHER_TOOLS]) {
  process.stdout.write(`${tool.slug} ... `)
  try {
    const r = await runTool(page, tool, inputBuf)
    results.push(r)
    console.log(`${r.status} (${r.ms}ms)`)
  } catch (e) {
    results.push({ slug: tool.slug, status: 'crash', ms: 0, errors: [e.message], output: null, shot: null })
    console.log(`crash — ${e.message}`)
  }
}

await browser.close()
server.kill()

await mkdir(OUT, { recursive: true })
await writeFile(join(OUT, 'report.html'), html(results, cardUrl))
console.log(`\n→ ${join(OUT, 'report.html')}`)

const bad = results.filter((r) => r.status === 'error' || r.status === 'crash')
if (bad.length) {
  console.log(`проблемные: ${bad.map((r) => r.slug).join(', ')}`)
  process.exitCode = 1
}

function html(rows, cardUrl) {
  const card = (r) => {
    const out = r.output
      ? r.output.startsWith('data:image')
        ? `<img src="${r.output}" alt="output">`
        : `<p class="note">выход не картинка (${r.output.slice(5, r.output.indexOf(';'))}) — смотри скрин</p>`
      : '<p class="note">файл на скачивание не появился</p>'
    return `<section>
  <h2>${r.slug} <span class="badge ${r.status}">${r.status}</span> <span class="ms">${r.ms}ms</span></h2>
  ${r.errors?.length ? `<pre class="err">${r.errors.join('\n')}</pre>` : ''}
  <div class="pair">
    <figure><figcaption>вход</figcaption><img src="${cardUrl}" alt="input"></figure>
    <figure><figcaption>выход</figcaption>${out}</figure>
  </div>
  ${r.shot ? `<figure class="shot"><figcaption>скрин страницы</figcaption><img src="${r.shot}" alt="screenshot"></figure>` : ''}
</section>`
  }

  return `<title>cutbg — визуальный прогон тулов</title>
<style>
  :root { color-scheme: light dark; --bg:#fff; --fg:#0f172a; --mut:#64748b; --line:#e2e8f0; --card:#f8fafc; }
  @media (prefers-color-scheme: dark) { :root { --bg:#0b1120; --fg:#e2e8f0; --mut:#94a3b8; --line:#1e293b; --card:#111827; } }
  :root[data-theme="dark"] { --bg:#0b1120; --fg:#e2e8f0; --mut:#94a3b8; --line:#1e293b; --card:#111827; }
  :root[data-theme="light"] { --bg:#fff; --fg:#0f172a; --mut:#64748b; --line:#e2e8f0; --card:#f8fafc; }
  body { margin:0 auto; padding:2rem 1.25rem 5rem; max-width:1100px; background:var(--bg); color:var(--fg);
         font:16px/1.6 system-ui, sans-serif; }
  h1 { font-size:1.6rem; margin:0 0 .25rem; }
  .lead { color:var(--mut); margin:0 0 2rem; }
  section { border-top:1px solid var(--line); padding:1.5rem 0; }
  h2 { font-size:1.1rem; display:flex; align-items:center; gap:.6rem; margin:0 0 .9rem; }
  .badge { font-size:.7rem; text-transform:uppercase; letter-spacing:.04em; padding:.15rem .5rem;
           border-radius:99px; font-weight:700; }
  .badge.ok { background:#dcfce7; color:#166534; }
  .badge.error, .badge.crash { background:#fee2e2; color:#991b1b; }
  .badge\\.no-download, .badge.no-download { background:#fef9c3; color:#854d0e; }
  .ms { color:var(--mut); font-size:.8rem; font-weight:400; }
  .pair { display:grid; grid-template-columns:repeat(auto-fit,minmax(260px,1fr)); gap:1rem; }
  figure { margin:0; background:var(--card); border:1px solid var(--line); border-radius:10px; padding:.6rem; }
  figcaption { color:var(--mut); font-size:.78rem; margin-bottom:.5rem; }
  img { display:block; max-width:100%; height:auto; border-radius:6px;
        background:repeating-conic-gradient(#0002 0% 25%, transparent 0% 50%) 50%/16px 16px; }
  .shot { margin-top:1rem; }
  .note { color:var(--mut); font-size:.85rem; margin:0; }
  .err { background:#fee2e2; color:#991b1b; padding:.6rem .8rem; border-radius:8px; overflow-x:auto;
         font-size:.8rem; margin:0 0 .9rem; }
</style>
<h1>cutbg — визуальный прогон тулов</h1>
<p class="lead">Одна тест-карта через каждый тул: текст трёх кеглей, резкие края, мелкая клетка
и цветовые плашки. Смотри на выход — замыливание, банды, съехавший кроп и пережатый текст
видны сразу. Шахматка под картинкой = прозрачность.</p>
${rows.map(card).join('\n')}`
}
