import { readFile } from 'node:fs/promises'
import { test, expect } from './base'
import { tools } from '../../utils/tools'
import { makePng, makeNoisyPng } from '../fixture'

const upload = { name: 'sample.png', mimeType: 'image/png', buffer: makePng(128) }

test('home lists every tool and has SEO title', async ({ page }) => {
  await page.goto('/')
  await expect(page).toHaveTitle(/cutbg/i)
  for (const t of tools) {
    await expect(page.locator(`a[href="/${t.slug}"]`).first()).toBeVisible()
  }
})

// Каждая страница тула отдаёт 200 и рендерит H1.
for (const t of tools) {
  test(`page /${t.slug} loads`, async ({ page }) => {
    const res = await page.goto(`/${t.slug}`)
    expect(res?.status()).toBe(200)
    await expect(page.locator('h1')).toBeVisible()
  })
}

// Функциональный смоук: тулы на canvas реально обрабатывают картинку и дают скачать.
// bg-removal (модель ~56 МБ) — полный прогон в bg-model.spec.ts, здесь только загрузка страницы выше.
const CANVAS_TOOLS = [
  'compress-image',
  'convert-image',
  'resize-image',
  'remove-metadata',
  'favicon-generator',
  'image-to-pdf',
  'crop-image',
  'rotate-image',
  'circle-crop',
  'pixelate-image',
  'watermark-image',
]

for (const slug of CANVAS_TOOLS) {
  test(`${slug} processes an image and offers a download`, async ({ page }) => {
    await page.goto(`/${slug}`)
    await page.setInputFiles('input[type=file]', upload)
    if (slug === 'resize-image') {
      await page.getByRole('button', { name: /^resize$/i }).click()
    }
    if (slug === 'crop-image') {
      await page.getByRole('button', { name: /^crop$/i }).click()
    }
    if (slug === 'pixelate-image') {
      await page.getByRole('button', { name: /^apply$/i }).click()
    }
    if (slug === 'watermark-image') {
      await page.getByRole('button', { name: /^download$/i }).click()
    }
    await expect(page.locator('a[download]').first()).toBeVisible({ timeout: 20000 })
    await expect(page.locator('p.error')).toHaveCount(0)
  })
}

// HEIC нельзя сгенерить кодом, поэтому лежит готовая фикстура: 480x360, метаданные
// вычищены (в исходнике с айфона были GPS и дата съёмки).
test('heic-to-jpg decodes a real HEIC and offers a download', async ({ page }) => {
  const heic = await readFile(new URL('../fixtures/sample.heic', import.meta.url))
  await page.goto('/heic-to-jpg')
  await page.setInputFiles('input[type=file]', { name: 'sample.heic', mimeType: 'image/heic', buffer: heic })
  await expect(page.locator('a[download]').first()).toBeVisible({ timeout: 30000 })
  await expect(page.locator('p.error')).toHaveCount(0)
})

// Preset SEO-страницы: compress-to-target и resize-to-preset обрабатывают картинку.
test('compress-image-to-100kb compresses and offers a download', async ({ page }) => {
  await page.goto('/compress-image-to-100kb')
  await expect(page.locator('h1')).toContainText(/100 KB/i)
  await page.setInputFiles('input[type=file]', upload)
  await expect(page.locator('a[download]').first()).toBeVisible({ timeout: 20000 })
  await expect(page.locator('p.error')).toHaveCount(0)
})

test('resize-image-instagram-post resizes and offers a download', async ({ page }) => {
  await page.goto('/resize-image-instagram-post')
  await expect(page.locator('h1')).toContainText(/1080/i)
  await page.setInputFiles('input[type=file]', upload)
  await expect(page.locator('a[download]').first()).toBeVisible({ timeout: 20000 })
  await expect(page.locator('p.error')).toHaveCount(0)
})

// Блог локализован: индекс и статья открываются на en и на локали (перевод виден).
test('blog index lists articles and links to them', async ({ page }) => {
  await page.goto('/blog')
  await expect(page.locator('h1')).toContainText(/blog/i)
  const first = page.locator('a[href^="/blog/"]').first()
  await expect(first).toBeVisible()
  await first.click()
  await expect(page.locator('article h1')).toBeVisible()
})

test('localized blog article renders translated content', async ({ page }) => {
  const res = await page.goto('/es/blog/how-to-compress-images-for-email')
  expect(res?.status()).toBe(200)
  await expect(page.locator('article h1')).toBeVisible()
  // тело статьи должно быть на испанском (заголовок раздела переведён)
  await expect(page.locator('article')).toContainText(/navegador/i)
})

// PDF-тулы: генерим валидные PDF-фикстуры через pdf-lib.
async function makePdf(pages: number): Promise<Buffer> {
  const { PDFDocument } = await import('pdf-lib')
  const d = await PDFDocument.create()
  for (let i = 0; i < pages; i++) d.addPage([200, 200])
  return Buffer.from(await d.save())
}

test('merge-pdf combines PDFs into one download', async ({ page }) => {
  await page.goto('/merge-pdf')
  await page.setInputFiles('input[type=file]', [
    { name: 'a.pdf', mimeType: 'application/pdf', buffer: await makePdf(1) },
    { name: 'b.pdf', mimeType: 'application/pdf', buffer: await makePdf(2) },
  ])
  await expect(page.locator('a[download]').first()).toBeVisible({ timeout: 20000 })
  await expect(page.locator('p.error')).toHaveCount(0)
})

test('split-pdf splits into pages and offers a zip', async ({ page }) => {
  await page.goto('/split-pdf')
  await page.setInputFiles('input[type=file]', { name: 'doc.pdf', mimeType: 'application/pdf', buffer: await makePdf(3) })
  await page.getByRole('button', { name: /split into pages/i }).click()
  await expect(page.locator('a[download]').first()).toBeVisible({ timeout: 20000 })
  await expect(page.locator('p.error')).toHaveCount(0)
})

// pdf-to-jpg / pdf-to-png render pages via pdf.js (verifies the worker loads in the prod build).
for (const slug of ['pdf-to-jpg', 'pdf-to-png']) {
  test(`${slug} renders PDF pages to images`, async ({ page }) => {
    await page.goto(`/${slug}`)
    await page.setInputFiles('input[type=file]', { name: 'doc.pdf', mimeType: 'application/pdf', buffer: await makePdf(2) })
    await expect(page.locator('a[download]').first()).toBeVisible({ timeout: 30000 })
    await expect(page.locator('p.error')).toHaveCount(0)
  })
}

test('jpg-to-pdf combines images into a PDF', async ({ page }) => {
  await page.goto('/jpg-to-pdf')
  await page.setInputFiles('input[type=file]', upload)
  await expect(page.locator('a[download]').first()).toBeVisible({ timeout: 20000 })
  await expect(page.locator('p.error')).toHaveCount(0)
})

test('rotate-pdf rotates and offers a download', async ({ page }) => {
  await page.goto('/rotate-pdf')
  await page.setInputFiles('input[type=file]', { name: 'doc.pdf', mimeType: 'application/pdf', buffer: await makePdf(2) })
  await expect(page.locator('a[download]').first()).toBeVisible({ timeout: 20000 })
  await expect(page.locator('p.error')).toHaveCount(0)
})

// compress-pdf: build an image-heavy PDF (noisy PNG deflates poorly → big file)
// so JPEG re-rendering genuinely shrinks it, exercising the real download path.
async function makeImagePdf(): Promise<Buffer> {
  const { PDFDocument } = await import('pdf-lib')
  const doc = await PDFDocument.create()
  // большая картинка на маленькой A4-странице — как скан в 300 DPI: инструмент
  // рендерит страницу в низком разрешении, поэтому файл реально ужимается.
  const png = await doc.embedPng(makeNoisyPng(1200))
  const p = doc.addPage([595, 842])
  p.drawImage(png, { x: 0, y: 0, width: 595, height: 842 })
  return Buffer.from(await doc.save())
}

test('compress-pdf shrinks an image-heavy PDF', async ({ page }) => {
  await page.goto('/compress-pdf')
  await page.setInputFiles('input[type=file]', { name: 'scan.pdf', mimeType: 'application/pdf', buffer: await makeImagePdf() })
  await expect(page.locator('a[download]').first()).toBeVisible({ timeout: 30000 })
  // в гайде под тулом есть таблица с «−82%», поэтому ищем именно строку результата
  await expect(page.locator('p', { hasText: /^−\d+%$/ })).toBeVisible()
  await expect(page.locator('p.error')).toHaveCount(0)
})

test('compress-pdf reports when a PDF cannot be shrunk', async ({ page }) => {
  await page.goto('/compress-pdf')
  // пустой/текстовый PDF уже компактный → честно сообщает, а не раздувает файл
  await page.setInputFiles('input[type=file]', { name: 'text.pdf', mimeType: 'application/pdf', buffer: await makePdf(2) })
  // фраза уникальна для результат-блока (в howP/FAQ её нет)
  await expect(page.getByText(/rasterising it would not/i)).toBeVisible({ timeout: 30000 })
  await expect(page.locator('p.error')).toHaveCount(0)
})

test('delete-pdf-pages removes pages and offers a download', async ({ page }) => {
  await page.goto('/delete-pdf-pages')
  await page.setInputFiles('input[type=file]', { name: 'doc.pdf', mimeType: 'application/pdf', buffer: await makePdf(3) })
  await page.getByPlaceholder(/2,5-7/).fill('2')
  await page.getByRole('button', { name: /delete pages/i }).click()
  await expect(page.locator('a[download]').first()).toBeVisible({ timeout: 20000 })
  await expect(page.locator('p.error')).toHaveCount(0)
})

test('add-page-numbers stamps numbers and offers a download', async ({ page }) => {
  await page.goto('/add-page-numbers')
  await page.setInputFiles('input[type=file]', { name: 'doc.pdf', mimeType: 'application/pdf', buffer: await makePdf(2) })
  await expect(page.locator('a[download]').first()).toBeVisible({ timeout: 20000 })
  await expect(page.locator('p.error')).toHaveCount(0)
})

test('sign-pdf stamps a drawn signature onto a PDF', async ({ page }) => {
  await page.goto('/sign-pdf')
  await page.setInputFiles('input[type=file]', { name: 'doc.pdf', mimeType: 'application/pdf', buffer: await makePdf(1) })
  const pad = page.locator('canvas')
  await expect(pad).toBeVisible()
  const box = (await pad.boundingBox())!
  // рисуем короткий штрих
  await page.mouse.move(box.x + 30, box.y + box.height / 2)
  await page.mouse.down()
  await page.mouse.move(box.x + box.width - 30, box.y + box.height / 2, { steps: 8 })
  await page.mouse.up()
  await page.getByRole('button', { name: /place signature/i }).click()
  await expect(page.locator('a[download]').first()).toBeVisible({ timeout: 20000 })
  await expect(page.locator('p.error')).toHaveCount(0)
})

test('instagram-grid slices an image into tiles', async ({ page }) => {
  await page.goto('/instagram-grid')
  await page.setInputFiles('input[type=file]', upload)
  await page.getByRole('button', { name: /^split$/i }).click()
  await expect(page.locator('a[download]').first()).toBeVisible({ timeout: 20000 })
  await expect(page.locator('p.error')).toHaveCount(0)
})

test('exif-viewer reads image metadata', async ({ page }) => {
  await page.goto('/exif-viewer')
  await page.setInputFiles('input[type=file]', upload)
  // у fixture-PNG нет EXIF, но размеры читаются → строка Dimensions
  await expect(page.getByText(/128 × 128/)).toBeVisible({ timeout: 20000 })
  await expect(page.locator('p.error')).toHaveCount(0)
})

// image-to-base64 не отдаёт файл — проверяем, что textarea получает data-URI.
test('image-to-base64 encodes and shows the data URI', async ({ page }) => {
  await page.goto('/image-to-base64')
  await page.setInputFiles('input[type=file]', upload)
  await expect(page.locator('textarea')).toHaveValue(/^data:image\//, { timeout: 20000 })
  await expect(page.locator('p.error')).toHaveCount(0)
})

// Color picker не отдаёт файл — проверяем, что после загрузки показывает HEX.
test('color-picker samples a color and shows a hex value', async ({ page }) => {
  await page.goto('/color-picker')
  await page.setInputFiles('input[type=file]', upload)
  await expect(page.getByText(/#[0-9a-f]{6}/i).first()).toBeVisible({ timeout: 20000 })
  await expect(page.locator('p.error')).toHaveCount(0)
})

// Батч: пачка файлов обрабатывается и отдаётся одним zip.
for (const slug of ['compress-image', 'convert-image']) {
  test(`${slug} handles a batch and offers a zip`, async ({ page }) => {
    await page.goto(`/${slug}`)
    await page.setInputFiles('input[type=file]', [
      { name: 'a.png', mimeType: 'image/png', buffer: makePng(96) },
      { name: 'b.png', mimeType: 'image/png', buffer: makePng(120) },
    ])
    await expect(page.getByText(/download all as \.zip/i)).toBeVisible({ timeout: 20000 })
    await expect(page.locator('p.error')).toHaveCount(0)
  })
}

// ---- Регрессии картиночных тулов ----

type Page = import('@playwright/test').Page

// Картинка нужного формата, нарисованная самим браузером (JPEG/WebP кодом в node
// не сгенерить без зависимостей). transparent — левая половина прозрачная.
async function browserImage(page: Page, o: { w: number; h: number; type: string; transparent?: boolean }): Promise<Buffer> {
  const b64 = await page.evaluate(({ w, h, type, transparent }) => {
    const c = document.createElement('canvas')
    c.width = w
    c.height = h
    const ctx = c.getContext('2d')!
    ctx.fillStyle = '#3366cc'
    ctx.fillRect(transparent ? w / 2 : 0, 0, transparent ? w / 2 : w, h)
    return c.toDataURL(type, 0.92).split(',')[1]
  }, o)
  return Buffer.from(b64, 'base64')
}

// Пиксель (x, y) и тип скачиваемого результата.
async function inspectDownload(page: Page, x = 0, y = 0) {
  return page.locator('a[download]').first().evaluate(async (a: HTMLAnchorElement, [x, y]) => {
    const blob = await (await fetch(a.href)).blob()
    const bmp = await createImageBitmap(blob)
    const c = document.createElement('canvas')
    c.width = bmp.width
    c.height = bmp.height
    const ctx = c.getContext('2d')!
    ctx.drawImage(bmp, 0, 0)
    const px = Array.from(ctx.getImageData(x, y, 1, 1).data)
    return { type: blob.type, size: blob.size, w: bmp.width, h: bmp.height, px, name: a.download }
  }, [x, y])
}

async function downloadSize(page: Page): Promise<number> {
  return page.locator('a[download]').first().evaluate(async (a: HTMLAnchorElement) => (await (await fetch(a.href)).blob()).size)
}

// Баг: browser-image-compression сдавался после 10 итераций и на крупном фото отдавал
// одинаковые ~400 КБ для целей 100/50/20 КБ. Шум сжимается хуже любого фото.
for (const kb of [20, 100]) {
  test(`compress-image-to-${kb}kb really fits a large noisy image under ${kb} KB`, async ({ page }) => {
    test.setTimeout(90000)
    await page.goto(`/compress-image-to-${kb}kb`)
    await page.setInputFiles('input[type=file]', { name: 'noise.png', mimeType: 'image/png', buffer: makeNoisyPng(1600) })
    await expect(page.locator('a[download]').first()).toBeVisible({ timeout: 80000 })
    expect(await downloadSize(page)).toBeLessThanOrEqual(kb * 1000)
    await expect(page.getByText(/couldn't get/i)).toHaveCount(0)
    await expect(page.locator('p.error')).toHaveCount(0)
  })
}

test('compress-image target-size mode fits under the target', async ({ page }) => {
  test.setTimeout(90000)
  await page.goto('/compress-image')
  await page.getByLabel(/target size/i).check()
  await page.setInputFiles('input[type=file]', { name: 'noise.png', mimeType: 'image/png', buffer: makeNoisyPng(1600) })
  await expect(page.locator('a[download]').first()).toBeVisible({ timeout: 80000 })
  // дефолтная цель — 200 KB
  expect(await downloadSize(page)).toBeLessThanOrEqual(200 * 1000)
  await expect(page.locator('p.error')).toHaveCount(0)
})

// Баг: всё, что не PNG, кодировалось в JPEG без подложки (прозрачное → чёрное),
// а имя файла сохраняло исходное расширение.
test('rotate-image keeps PNG transparency', async ({ page }) => {
  await page.goto('/rotate-image')
  const buffer = await browserImage(page, { w: 120, h: 80, type: 'image/png', transparent: true })
  await page.setInputFiles('input[type=file]', { name: 'logo.png', mimeType: 'image/png', buffer })
  await expect(page.locator('a[download]').first()).toBeVisible({ timeout: 20000 })
  const r = await inspectDownload(page, 2, 2)
  expect(r.type).toBe('image/png')
  expect(r.name).toMatch(/\.png$/)
  expect(r.px[3]).toBe(0)
})

test('rotate-image keeps a transparent WebP as WebP', async ({ page }) => {
  await page.goto('/rotate-image')
  const buffer = await browserImage(page, { w: 120, h: 80, type: 'image/webp', transparent: true })
  await page.setInputFiles('input[type=file]', { name: 'sticker.webp', mimeType: 'image/webp', buffer })
  await expect(page.locator('a[download]').first()).toBeVisible({ timeout: 20000 })
  const r = await inspectDownload(page, 2, 2)
  expect(r.type).toBe('image/webp')
  expect(r.name).toMatch(/\.webp$/)
  expect(r.px[3]).toBe(0)
})

test('resize preset "fit" pads a JPEG with white, not black', async ({ page }) => {
  await page.goto('/resize-image-instagram-post')
  const buffer = await browserImage(page, { w: 200, h: 100, type: 'image/jpeg' })
  await page.setInputFiles('input[type=file]', { name: 'wide.jpg', mimeType: 'image/jpeg', buffer })
  await expect(page.locator('a[download]').first()).toBeVisible({ timeout: 20000 })
  await page.getByLabel(/fit/i).check()
  await expect(page.locator('a[download]').first()).toBeVisible({ timeout: 20000 })
  await expect.poll(async () => (await inspectDownload(page, 5, 5)).px.slice(0, 3)).toEqual([255, 255, 255])
  const r = await inspectDownload(page, 5, 5)
  expect(r.type).toBe('image/jpeg')
  expect(r.name).toMatch(/\.jpg$/)
})

// Баг: 1:1 упиралось в низ картинки и давало 320×300 вместо квадрата.
test('crop-image keeps the chosen ratio at the image bounds', async ({ page }) => {
  await page.goto('/crop-image')
  const buffer = await browserImage(page, { w: 400, h: 300, type: 'image/png' })
  await page.setInputFiles('input[type=file]', { name: 'wide.png', mimeType: 'image/png', buffer })
  await page.getByRole('button', { name: '1:1' }).click()
  await expect(page.getByText('selection 300×300 px')).toBeVisible()
  await page.getByRole('button', { name: /^crop$/i }).click()
  await expect(page.locator('a[download]').first()).toBeVisible({ timeout: 20000 })
  const r = await inspectDownload(page)
  expect([r.w, r.h]).toEqual([300, 300])
})

// Баг: value у input не сбрасывался — повторный выбор того же файла не давал change.
test('picking the same file again re-loads it', async ({ page }) => {
  await page.goto('/crop-image')
  await page.setInputFiles('input[type=file]', upload)
  await page.getByRole('button', { name: /^crop$/i }).click()
  await expect(page.locator('a[download]').first()).toBeVisible({ timeout: 20000 })
  expect(await page.locator('input[type=file]').inputValue()).toBe('')
  await page.setInputFiles('input[type=file]', upload)
  // новый файл сбрасывает старый результат
  await expect(page.locator('a[download]')).toHaveCount(0)
  await expect(page.getByRole('button', { name: /^crop$/i })).toBeVisible()
})

// Баг: canvas молча откатывается в PNG на неподдерживаемом типе — выходил .avif с PNG внутри.
test('convert-image never hands out a PNG named .avif', async ({ page }) => {
  await page.goto('/convert-image')
  await page.setInputFiles('input[type=file]', upload)
  await expect(page.locator('a[download]').first()).toBeVisible({ timeout: 20000 })
  const avifOk = await page.evaluate(() => document.createElement('canvas').toDataURL('image/avif').startsWith('data:image/avif'))
  const opt = page.locator('select option[value="image/avif"]')
  if (!avifOk) {
    await expect(opt).toHaveAttribute('disabled', '')
    await expect(opt).toContainText(/not supported/i)
  } else {
    await page.locator('select').selectOption('image/avif')
    await expect(page.locator('a[download]').first()).toHaveAttribute('download', /\.avif$/, { timeout: 20000 })
    expect((await inspectDownload(page)).type).toBe('image/avif')
  }
})

// SVG: createImageBitmap в Chrome на нём падает — нужен фоллбэк через <img>.
test('favicon-generator accepts an SVG logo', async ({ page }) => {
  await page.goto('/favicon-generator')
  const svg = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#e11d48"/></svg>'
  await page.setInputFiles('input[type=file]', { name: 'logo.svg', mimeType: 'image/svg+xml', buffer: Buffer.from(svg) })
  await expect(page.locator('a[download]').first()).toBeVisible({ timeout: 20000 })
  await expect(page.locator('p.error')).toHaveCount(0)
  // apple-touch-icon (180) обязан быть непрозрачным: углы круга — белые, не прозрачные
  const corner = await page.locator('figure img').nth(1).evaluate(async (img: HTMLImageElement) => {
    const bmp = await createImageBitmap(await (await fetch(img.src)).blob())
    const c = document.createElement('canvas')
    c.width = bmp.width
    c.height = bmp.height
    const ctx = c.getContext('2d')!
    ctx.drawImage(bmp, 0, 0)
    return Array.from(ctx.getImageData(1, 1, 1, 1).data)
  })
  expect(corner).toEqual([255, 255, 255, 255])
})

// Баг: exifr.parse(blob, true) считал служебные поля JFIF/IHDR, и «Verified 0 tags» не загоралось.
test('remove-metadata verifies the cleaned file has no tags', async ({ page }) => {
  await page.goto('/remove-metadata')
  await page.setInputFiles('input[type=file]', upload)
  await expect(page.getByText(/verified: the downloaded image contains/i)).toBeVisible({ timeout: 20000 })
})

// Баг: одинаковые имена в батче затирали друг друга в zip.
test('convert-image dedupes duplicate names in a batch', async ({ page }) => {
  await page.goto('/convert-image')
  await page.setInputFiles('input[type=file]', [
    { name: 'a.png', mimeType: 'image/png', buffer: makePng(96) },
    { name: 'a.png', mimeType: 'image/png', buffer: makePng(120) },
  ])
  await expect(page.getByText(/download all as \.zip/i)).toBeVisible({ timeout: 20000 })
  await expect(page.getByText('a (2).jpg')).toBeVisible()
})

// GA: в обрезку фона бросают PDF. Вместо «не удалось прочитать» — ссылка на PDF→JPG.
test('remove-background points a PDF to pdf-to-jpg', async ({ page }) => {
  await page.goto('/remove-background')
  await page.locator('input[type=file]').first().setInputFiles({
    name: 'scan.pdf',
    mimeType: 'application/pdf',
    buffer: Buffer.from('%PDF-1.4\n%%EOF\n'),
  })
  await expect(page.getByTestId('bg-error')).toContainText('PDF')
  const link = page.getByTestId('bg-pdf-link')
  await expect(link).toHaveAttribute('href', '/pdf-to-jpg')
  await link.click()
  await expect(page).toHaveURL(/\/pdf-to-jpg$/)
})
