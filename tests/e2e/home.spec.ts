import { test, expect } from './base'

// Витрина пресетов на главной: ссылки ведут на живые страницы, на локалях — с префиксом.
test('home features popular presets that resolve', async ({ page, request }) => {
  await page.goto('/')
  const links = page.locator('a[href^="/compress-image-to-"], a[href^="/resize-image-"]')
  await expect(links.first()).toBeVisible()
  const hrefs = [...new Set(await links.evaluateAll((as) => as.map((a) => a.getAttribute('href'))))]
  expect(hrefs).toContain('/compress-image-to-250kb')
  expect(hrefs).toContain('/resize-image-4k')
  for (const h of hrefs) expect((await request.get(h!)).status(), h!).toBe(200)
})

test('localized home links presets under the locale prefix', async ({ page }) => {
  await page.goto('/id')
  await expect(page.locator('a[href="/id/compress-image-to-250kb"]').first()).toBeVisible()
  await expect(page.getByText('Ukuran populer')).toBeVisible()
})

// Гайд под инструментом рендерится в HTML (для поисковика) и только там, где есть
// файл для этой локали: английский текст на языковой странице = дубль.
test('tool guide is server-rendered and locale-specific', async ({ request }) => {
  const en = await (await request.get('/heic-to-jpg')).text()
  expect(en).toContain('Which iPhone photos convert')
  const other = await (await request.get('/crop-image')).text()
  expect(other).not.toContain('Which iPhone photos convert')
})
