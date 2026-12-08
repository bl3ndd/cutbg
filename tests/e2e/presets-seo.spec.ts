import { test, expect } from './base'

// Фото-пресеты (3x4/4x6 см) и малые размеры пре-рендерятся во всех локалях.
const NEW_PAGES: [string, RegExp][] = [
  ['/compress-image-to-10kb', /10 KB/],
  ['/resize-image-3x4-cm', /354 × 472 \(3x4 cm photo\)/],
  ['/resize-image-4x6-cm', /472 × 709/],
  ['/id/compress-image-to-20kb', /20 KB/],
  ['/vi/resize-image-3x4-cm', /354 × 472/],
  ['/ru/compress-image-to-5mb', /5 МБ/],
]

// Удалённые пресеты/пары больше не пререндерятся (на проде их ловит 301 из vercel.json).
// tests/serve.mjs отдаёт на неизвестный путь 404.html со статусом 200 — проверяем, что это он,
// а не пререндеренная страница (у той в HTML есть <h1>).
for (const path of ['/compress-image-to-50kb', '/de/compress-image-to-500kb', '/resize-image-35x45-mm', '/convert/png-to-jpg', '/ja/convert/webp-to-jpg']) {
  test(`${path} удалена`, async ({ request }) => {
    expect(await (await request.get(path)).text()).not.toContain('<h1')
  })
}

for (const [path, h1] of NEW_PAGES) {
  test(`${path} отдаётся и рендерит H1`, async ({ page }) => {
    const res = await page.goto(path)
    expect(res?.status()).toBe(200)
    await expect(page.locator('h1')).toHaveText(h1)
  })
}

test('фото-пресет: title с физическим размером и пикселями', async ({ page }) => {
  await page.goto('/vi/resize-image-3x4-cm')
  await expect(page).toHaveTitle(/^Cắt ảnh thẻ 3x4 cm online — 354 × 472 px/)
  await page.goto('/resize-image-4x6-cm')
  await expect(page).toHaveTitle(/4x6 cm \(472 × 709 px\)/)
})

test('/fr/compress-image-to-100kb: единицы «Ko» в title, H1 и description', async ({ page }) => {
  await page.goto('/fr/compress-image-to-100kb')
  await expect(page).toHaveTitle(/100 Ko/)
  await expect(page.locator('h1')).toHaveText(/100 Ko/)
  const desc = await page.locator('meta[name="description"]').first().getAttribute('content')
  expect(desc).toContain('100 Ko')
  // Соседние размеры в «Autres tailles cibles» тоже во французских единицах
  await expect(page.locator('a[href="/fr/compress-image-to-2mb"]')).toHaveText('2 Mo')
})

test('сниппеты пресетов уникальны: у 100 KB и 20 KB разные description', async ({ page }) => {
  await page.goto('/compress-image-to-100kb')
  const a = await page.locator('meta[name="description"]').first().getAttribute('content')
  await page.goto('/compress-image-to-20kb')
  const b = await page.locator('meta[name="description"]').first().getAttribute('content')
  expect(a).toMatch(/no upload/i)
  expect(a!.replace('100 KB', '')).not.toBe(b!.replace('20 KB', ''))
})

// Статьи, которые делят запросы с пресетом/тулом, ведут на него CTA сверху и снизу.
const CTAS: [string, string][] = [
  ['/blog/compress-image-to-100kb', '/compress-image-to-100kb'],
  ['/vi/blog/compress-image-to-100kb', '/vi/compress-image-to-100kb'],
  ['/hi/blog/compress-image-to-100kb', '/hi/compress-image-to-100kb'],
  ['/blog/crop-photo-into-circle', '/circle-crop'],
  ['/blog/convert-webp-to-jpg', '/convert-image'],
  ['/id/blog/resize-image-1200x627', '/id/resize-image-linkedin-post'],
  ['/blog/combine-images-into-one-pdf', '/image-to-pdf'],
]

for (const [blog, target] of CTAS) {
  test(`${blog} → CTA на ${target}`, async ({ page }) => {
    await page.goto(blog)
    const cta = page.getByTestId('blog-cta')
    await expect(cta).toHaveCount(2)
    await expect(cta.first()).toHaveAttribute('href', target)
    await expect(cta.first()).toBeVisible()
  })
}

test('CTA блога ведёт на рабочую страницу пресета', async ({ page }) => {
  await page.goto('/fr/blog/compress-image-to-100kb')
  await expect(page.getByTestId('blog-cta').first()).toContainText('100 Ko')
  await page.getByTestId('blog-cta').first().click()
  await expect(page).toHaveURL(/\/fr\/compress-image-to-100kb$/)
  await expect(page.locator('h1')).toHaveText(/100 Ko/)
})
