import { test, expect, type Page } from './base'
import { makePng } from '../fixture'

// Вставка картинки из буфера (Ctrl/Cmd+V) — синтетический paste с файлом, системный буфер не трогаем.
async function pastePng(page: Page, name = 'clip.png') {
  const b64 = makePng(64).toString('base64')
  await page.evaluate(
    ([b64, name]) => {
      const bin = Uint8Array.from(atob(b64), (c) => c.charCodeAt(0))
      const dt = new DataTransfer()
      dt.items.add(new File([bin], name, { type: 'image/png' }))
      document.body.dispatchEvent(new ClipboardEvent('paste', { clipboardData: dt, bubbles: true, cancelable: true }))
    },
    [b64, name],
  )
}

test('paste an image anywhere on a tool page (shared DropZone)', async ({ page }) => {
  await page.goto('/compress-image-to-100kb')
  // Слушатель вешается при гидрации — вставляем, пока страница не начнёт обработку.
  await expect(async () => {
    await pastePng(page)
    await expect(page.locator('main a[download]').first()).toBeVisible({ timeout: 3000 })
  }).toPass({ timeout: 20000 })
})

test('remove-background: samples are offered before a file is chosen', async ({ page }) => {
  await page.goto('/remove-background')
  for (const s of ['person', 'dog', 'cat']) await expect(page.getByTestId(`bg-sample-${s}`)).toBeVisible()
  const r = await page.request.get('/samples/dog.webp')
  expect(r.headers()['content-type']).toContain('image/webp')
})

// Префетч модели: на десктопе — по наведению на дропзону, на телефоне — никогда.
test('model prefetch: desktop on hover, never on a phone', async ({ browser }) => {
  for (const phone of [false, true]) {
    const ctx = await browser.newContext(
      phone ? { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true } : { viewport: { width: 1280, height: 800 } },
    )
    const hits: string[] = []
    await ctx.route(/\/bg-model\//, (r) => (hits.push(r.request().url()), r.abort()))
    const page = await ctx.newPage()
    await page.goto('/remove-background')
    await page.waitForLoadState('load')
    if (!phone) await page.locator('[data-dropzone]').hover()
    await page.waitForTimeout(phone ? 4500 : 1500)
    if (phone) expect(hits).toEqual([])
    else expect(hits.length).toBeGreaterThan(0)
    await ctx.close()
  }
})

test('desktop prefetch is skipped when the browser asks to save data', async ({ browser }) => {
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 } })
  await ctx.addInitScript(() => Object.defineProperty(navigator, 'connection', { value: { saveData: true, effectiveType: '4g' } }))
  const hits: string[] = []
  await ctx.route(/\/bg-model\//, (r) => (hits.push(r.request().url()), r.abort()))
  const page = await ctx.newPage()
  await page.goto('/remove-background')
  await page.locator('[data-dropzone]').hover()
  await page.waitForTimeout(4000)
  expect(hits).toEqual([])
  await ctx.close()
})

// Застрявшая загрузка модели: через 15 с без байтов — понятное сообщение и перезапуск.
test('stalled model download shows a retry instead of spinning', async ({ page, context }) => {
  test.setTimeout(60_000)
  await context.route(/\/bg-model\//, () => {
    /* не отвечаем — запрос висит */
  })
  await page.goto('/remove-background')
  await page.locator('input[type="file"]').setInputFiles({ name: 'a.png', mimeType: 'image/png', buffer: makePng(64) })
  await expect(page.getByTestId('bg-stalled')).toBeVisible({ timeout: 25_000 })
  await expect(page.getByTestId('bg-stalled-retry')).toBeVisible()
})

// remove.bg: оба текста в HTML, нужный выбирается по дате без пересборки.
test('remove.bg wording switches to past tense after Dec 1, 2026 without a rebuild', async ({ page }) => {
  await page.goto('/alternatives/remove-bg')
  await expect(page.locator('main .rbg-open').first()).toBeVisible()
  await expect(page.locator('main .rbg-closed').first()).toBeHidden()

  await page.addInitScript(() => {
    const now = Date.parse('2026-12-02T10:00:00Z')
    Date.now = () => now
  })
  await page.goto('/alternatives/remove-bg')
  await expect(page.locator('main .rbg-closed').first()).toBeVisible()
  await expect(page.locator('main .rbg-open').first()).toBeHidden()
  // На самом туле remove.bg не упоминается (решение владельца 25.11) — только страница сравнения.
  await page.goto('/remove-background')
  await expect(page.locator('main').getByText(/remove\.bg/i)).toHaveCount(0)
})
