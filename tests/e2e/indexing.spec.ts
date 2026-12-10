import { test, expect } from './base'

// Google с 10.12.2026 — только 20 страниц (GOOGLE_INDEXED в utils/indexing.ts), остальным meta googlebot noindex.
// Bing/DDG meta googlebot не читают; sitemap для них — прежнее ядро (isIndexable).
const robots = (page: import('./base').Page) => page.locator('meta[name="googlebot"]')
const hreflangs = (page: import('./base').Page) =>
  page.locator('link[rel="alternate"][hreflang]').evaluateAll((els) => els.map((e) => e.getAttribute('hreflang') || ''))

test('core pages are indexable and point hreflang only at indexable versions', async ({ page }) => {
  await page.goto('/compress-image')
  await expect(robots(page)).toHaveCount(0)
  const langs = await hreflangs(page)
  expect(langs.length).toBeGreaterThan(0)
  expect(langs.every((l) => /^(en|id|x-default)/.test(l))).toBe(true)
  expect(langs.some((l) => l.startsWith('vi') || l.startsWith('de'))).toBe(false)

  await page.goto('/th/remove-background')
  await expect(robots(page)).toHaveCount(0)
})

test('former core pages outside the Google 20 are noindex for Google', async ({ page }) => {
  for (const path of ['/id/compress-image-to-100kb', '/vi/compress-image', '/compress-pdf', '/blog/clip-to-png']) {
    await page.goto(path)
    await expect(robots(page)).toHaveAttribute('content', 'noindex, follow')
    await expect(page.locator('meta[name="robots"]')).toHaveCount(0)
  }
})

test('long-tail pages stay usable but are noindex for Google only, without hreflang', async ({ page }) => {
  for (const path of ['/de/compress-image', '/id/blog', '/hi/remove-background']) {
    await page.goto(path)
    await expect(robots(page)).toHaveAttribute('content', 'noindex, follow')
    await expect(page.locator('meta[name="robots"]')).toHaveCount(0)
    expect(await hreflangs(page)).toEqual([])
    await expect(page.locator('h1').first()).toBeVisible()
  }
})

test('non-core locales are closed entirely, even pages that used to be reopened', async ({ page }) => {
  for (const path of ['/hi/blog/compress-image-to-100kb', '/fr/compress-image-to-100kb', '/ru/resize-image-4k']) {
    await page.goto(path)
    await expect(robots(page)).toHaveAttribute('content', 'noindex, follow')
    expect(await hreflangs(page)).toEqual([])
  }
})

test('sitemap keeps the wider core for Bing', async ({ request }) => {
  const index = await (await request.get('/sitemap_index.xml')).text()
  expect(index).toContain('en-US.xml')
  expect(index).toContain('id-ID.xml')
  for (const l of ['ja-JP', 'th-TH', 'vi-VN']) expect(index).toContain(`${l}.xml`)
  for (const l of ['hi-IN', 'de-DE', 'fr-FR', 'ko-KR', 'it-IT']) expect(index).not.toContain(`${l}.xml`)
  const id = await (await request.get('/__sitemap__/id-ID.xml')).text()
  expect(id).toContain('/id/compress-image<')
  expect(id).toContain('/id/resize-image-3x4-cm<')
  // две статьи id открыты через INDEXED_EXTRA (12.11), блог в целом — нет
  expect(id).not.toContain('/id/blog<')
  expect(id).not.toContain('/id/blog/clip-to-png<')
  expect(id).not.toContain('hreflang="de')
})
