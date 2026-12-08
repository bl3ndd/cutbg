import { test, expect, type Page } from './base'

// Ловим события Umami своим window.umami (настоящий трекер заглушен в base.ts).
async function captureEvents(page: Page) {
  await page.addInitScript(() => {
    const sent: any[] = ((window as any).__umami = [])
    ;(window as any).umami = { track: (f: (p: object) => object) => sent.push(f({ url: '/' })) }
  })
}
const events = (page: Page, name: string) =>
  page.evaluate((n) => (window as any).__umami.filter((p: any) => p.name === n).map((p: any) => p.data), name)

// Ждём гидрацию: до неё v-model не видит ввод.
async function hydrated(page: Page) {
  await expect(page.locator('[data-testid="tool-search-header"][data-ready]')).toBeAttached()
}

test.describe('desktop', () => {
  test.use({ viewport: { width: 1366, height: 768 } })

  test('header: type, arrows, Enter opens the tool; aria combobox wiring', async ({ page }) => {
    await page.goto('/compress-image')
    await hydrated(page)
    const input = page.getByRole('combobox', { name: 'Search tools' }).first()
    await expect(input).toHaveAttribute('aria-expanded', 'false')
    await input.fill('pdf')
    await expect(input).toHaveAttribute('aria-expanded', 'true')
    const options = page.getByTestId('tool-search-header-option')
    await expect(options.first()).toBeVisible()
    expect(await options.count()).toBeGreaterThan(3)
    await expect(options.first()).toHaveAttribute('aria-selected', 'true')
    await expect(input).toHaveAttribute('aria-activedescendant', 'tool-search-header-opt-0')

    await input.press('ArrowDown')
    await expect(options.nth(1)).toHaveAttribute('aria-selected', 'true')
    await expect(input).toHaveAttribute('aria-activedescendant', 'tool-search-header-opt-1')
    await input.press('ArrowUp')
    await input.press('ArrowUp') // с первого — на последний
    await expect(options.last()).toHaveAttribute('aria-selected', 'true')

    await input.fill('merge')
    await expect(options.first()).toContainText('Merge PDF')
    await input.press('Enter')
    await expect(page).toHaveURL(/\/merge-pdf$/)
    await expect(input).toHaveValue('')
    await expect(input).toHaveAttribute('aria-expanded', 'false')
  })

  test('Ctrl+K / Cmd+K focuses the header field, Esc closes the list', async ({ page }) => {
    await page.goto('/')
    await hydrated(page)
    const input = page.getByTestId('tool-search-header-input')
    await page.keyboard.press('Control+k')
    await expect(input).toBeFocused()
    await page.keyboard.press('Meta+k')
    await expect(input).toBeFocused()
    await page.keyboard.type('heic')
    await expect(page.getByTestId('tool-search-header-option').first()).toContainText('HEIC')
    await page.keyboard.press('Escape')
    await expect(page.locator('#tool-search-header-list')).toBeHidden()
    await expect(input).toHaveValue('heic')
  })

  test('click on a result opens it; no results → one search_no_results event', async ({ page }) => {
    await captureEvents(page)
    await page.goto('/')
    await hydrated(page)
    const input = page.getByTestId('tool-search-header-input')
    await input.fill('qr')
    await page.getByTestId('tool-search-header-option').first().click()
    await expect(page).toHaveURL(/\/qr-code-generator$/)

    await input.fill('video to gif please')
    await expect(page.getByTestId('tool-search-header-empty')).toContainText('video to gif please')
    await expect(page.getByRole('status').filter({ hasText: 'No tools match' })).toHaveCount(1)
    await expect.poll(() => events(page, 'search_no_results')).toEqual([
      expect.objectContaining({ query: 'video to gif please', source: 'header', tool: 'qr-code-generator' }),
    ])
    // тот же запрос ещё раз и поиск с результатами — новых событий нет
    await input.press('Enter')
    await input.fill('gif')
    await page.waitForTimeout(1500)
    expect(await events(page, 'search_no_results')).toHaveLength(1)
    // запрос обрезается до 50 символов
    await input.fill('x'.repeat(80))
    await expect.poll(async () => (await events(page, 'search_no_results')).length).toBe(2)
    expect((await events(page, 'search_no_results'))[1].query).toBe('x'.repeat(50))
    // не ломает конвенцию тулов: это не ошибка тула
    expect(await events(page, 'tool_error')).toEqual([])
  })

  test('home field searches in the page language with English synonyms', async ({ page }) => {
    await page.goto('/ru')
    await hydrated(page)
    const input = page.getByTestId('tool-search-home-input')
    await expect(input).toHaveAttribute('placeholder', /.+/)
    await input.fill('фон')
    const first = page.getByTestId('tool-search-home-option').first()
    await expect(first).toContainText('Удалить фон')
    await input.fill('jpg')
    await expect(page.getByTestId('tool-search-home-option').filter({ hasText: 'HEIC' })).toHaveCount(1)
    await input.press('Enter')
    await expect(page).toHaveURL(/\/ru\/[a-z-]+$/)
  })

  test('no search markup leaks into the prerendered HTML', async ({ request }) => {
    const html = await (await request.get('/')).text()
    expect(html).toContain('tool-search-header-input')
    expect(html).not.toContain('tool-search-header-option')
    expect(html).not.toContain('No tools match')
  })
})

test('phone: magnifier expands the field over the header, Esc collapses it', async ({ browser }) => {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true })
  await ctx.route(/stats\.babyfooddiary\.com/, (r) => r.fulfill({ status: 204, body: '' }))
  const page = await ctx.newPage()
  await page.goto('/th')
  await hydrated(page)
  const toggle = page.getByTestId('tool-search-header-toggle')
  const input = page.getByTestId('tool-search-header-input')
  await expect(input).toBeHidden()
  await toggle.tap()
  await expect(input).toBeVisible()
  await expect(input).toBeFocused()
  await input.fill('ลบพื้นหลัง')
  const option = page.getByTestId('tool-search-header-option').first()
  await expect(option).toBeVisible()
  const box = (await page.locator('#tool-search-header-list').boundingBox())!
  expect(box.x).toBeGreaterThanOrEqual(0)
  expect(box.x + box.width).toBeLessThanOrEqual(390)
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390)

  await input.press('Escape')
  await expect(input).toBeHidden()
  await expect(page.getByTestId('tool-search-header-toggle')).toBeFocused()

  await page.getByTestId('tool-search-header-toggle').tap()
  await page.getByTestId('tool-search-header-input').fill('qr')
  await page.getByTestId('tool-search-header-option').first().tap()
  await expect(page).toHaveURL(/\/th\/qr-code-generator$/)
  await ctx.close()
})
