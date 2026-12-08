import { test, expect } from './base'

// Без Google и без баннера согласия: на сайте только cookieless Umami.
test('no Google requests and no cookie banner', async ({ page }) => {
  const google: string[] = []
  page.context().on('request', (r) => {
    if (/googletagmanager|google-analytics|googleapis|firebase/.test(r.url())) google.push(r.url())
  })
  await page.goto('/resize-image')
  await page.waitForLoadState('load')
  await page.waitForTimeout(1500)
  expect(google).toEqual([])
  await expect(page.getByRole('button', { name: 'Accept' })).toHaveCount(0)
})

// Трекер Umami помнит адрес первой загрузки (автоподсчёт выключен) — события после
// перехода внутри сайта раньше писались на landing-страницу. url кладём сами.
test('events after client-side navigation carry the new path', async ({ page }) => {
  await page.addInitScript(() => {
    const sent: any[] = ((window as any).__umami = [])
    ;(window as any).umami = { track: (f: (p: object) => object) => sent.push(f({ url: '/' })) }
  })
  await page.goto('/')
  await page.waitForLoadState('load')
  await page.locator('a[href="/remove-background"]').first().click()
  await expect(page).toHaveURL(/\/remove-background$/)
  // Любой клик по кнопке уже на новой странице — например, переключатель темы в шапке.
  await page.locator('header button:visible').first().click()
  const ev = await page.waitForFunction(() =>
    ((window as any).__umami as any[]).find((p) => p.name === 'button_click') ?? null,
  )
  const payload = (await ev.jsonValue()) as { url: string; data: { tool: string } }
  expect(payload.url).toBe('/remove-background')
  expect(payload.data.tool).toBe('remove-background')
})
