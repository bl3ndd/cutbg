import jsQR from 'jsqr'
import { test, expect, type Page } from './base'
import { makePng } from '../fixture'

// Ждём гидрацию: под нагрузкой Playwright успевает вписать значение раньше, и v-model его не видит.
async function open(page: Page, path = '/qr-code-generator') {
  await page.goto(path)
  await expect(page.locator('[data-testid="qr-tool"][data-hydrated]')).toBeAttached()
}

// Скачанный PNG читаем настоящим декодером: проверяем не «картинка появилась», а «телефон прочитает это».
async function scanPng(page: Page): Promise<string | null> {
  const link = page.getByTestId('qr-download-png')
  await expect(link).toHaveAttribute('href', /^blob:/)
  const img = await link.evaluate(async (a: HTMLAnchorElement) => {
    const bmp = await createImageBitmap(await (await fetch(a.href)).blob())
    // 1024² пикселей гнать в Node долго — уменьшаем до 256 без сглаживания (модули остаются чёткими).
    const S = 256
    const c = document.createElement('canvas')
    c.width = c.height = S
    const ctx = c.getContext('2d')!
    ctx.imageSmoothingEnabled = false
    ctx.drawImage(bmp, 0, 0, S, S)
    return { natural: bmp.width, px: Array.from(ctx.getImageData(0, 0, S, S).data) }
  })
  expect(img.natural).toBe(1024)
  return jsQR(Uint8ClampedArray.from(img.px), 256, 256)?.data ?? null
}

test('link: empty until typed, then preview + PNG/SVG that scan to the URL', async ({ page }) => {
  await page.addInitScript(() => {
    const sent: any[] = ((window as any).__umami = [])
    ;(window as any).umami = { track: (f: (p: object) => object) => sent.push(f({ url: '/' })) }
  })
  await open(page, '/qr-code-generator')
  await expect(page.getByTestId('qr-preview')).toBeVisible()
  await expect(page.locator('main a[download]')).toHaveCount(0)

  await page.getByTestId('qr-url').fill('cutbg.org/hello')
  await expect(page.getByTestId('qr-preview').locator('svg')).toBeVisible()
  await expect(page.getByTestId('qr-download-png')).toHaveAttribute('download', 'qr-url.png')
  await expect.poll(() => scanPng(page)).toBe('https://cutbg.org/hello')

  const svg = page.getByTestId('qr-download-svg')
  await expect(svg).toHaveAttribute('download', 'qr-url.svg')
  const svgText = decodeURIComponent((await svg.getAttribute('href'))!.replace(/^data:image\/svg\+xml;charset=utf-8,/, ''))
  expect(svgText).toMatch(/^<svg [^>]*viewBox="0 0 \d+ \d+"/)

  // Аналитика по соглашению сайта: один tool_result, скачивание — file_download с форматом.
  await page.getByTestId('qr-url').fill('cutbg.org/hello2')
  await page.getByTestId('qr-download-svg').click()
  const events = await page.evaluate(() => (window as any).__umami.map((p: any) => [p.name, p.data?.file_ext ?? null]))
  expect(events.filter(([n]: string[]) => n === 'tool_result')).toHaveLength(1)
  expect(events).toContainEqual(['file_download', 'svg'])
})

test('wifi: escaped payload scans back exactly', async ({ page }) => {
  await open(page, '/qr-code-generator')
  await page.getByTestId('qr-tab-wifi').click()
  await expect(page.getByTestId('qr-tab-wifi')).toHaveAttribute('aria-selected', 'true')
  await page.getByTestId('qr-ssid').fill('Cafe;Guest')
  await page.getByTestId('qr-password').fill('sun:ny,42')
  await expect.poll(() => scanPng(page)).toBe('WIFI:T:WPA;S:Cafe\\;Guest;P:sun\\:ny\\,42;;')
})

test('vcard, email and sms tabs produce their standard formats', async ({ page }) => {
  await open(page, '/qr-code-generator')
  await page.getByTestId('qr-tab-vcard').click()
  await page.getByTestId('qr-first-name').fill('Ann')
  await page.getByTestId('qr-vcard-phone').fill('+1 555 0102')
  await expect.poll(() => scanPng(page)).toBe('BEGIN:VCARD\r\nVERSION:3.0\r\nN:;Ann;;;\r\nFN:Ann\r\nTEL;TYPE=CELL:+15550102\r\nEND:VCARD')

  await page.getByTestId('qr-tab-email').click()
  await page.getByTestId('qr-email-to').fill('hi@example.com')
  await expect.poll(() => scanPng(page)).toBe('mailto:hi@example.com')

  await page.getByTestId('qr-tab-sms').click()
  await page.getByTestId('qr-sms-phone').fill('+66 81 234 5678')
  await expect.poll(() => scanPng(page)).toBe('sms:+66812345678')
})

test('?type= opens the matching tab (old QRafty pages redirect here)', async ({ page }) => {
  await open(page, '/qr-code-generator?type=sms')
  await expect(page.getByTestId('qr-tab-sms')).toHaveAttribute('aria-selected', 'true')
  await open(page, '/qr-code-generator?type=nope')
  await expect(page.getByTestId('qr-tab-url')).toHaveAttribute('aria-selected', 'true')
})

test('logo forces level H and the code still scans', async ({ page }) => {
  await open(page, '/qr-code-generator')
  await page.getByTestId('qr-url').fill('https://www.cutbg.org/qr-code-generator')
  await expect(page.getByTestId('qr-ecc')).toBeEnabled()
  await page.getByTestId('qr-logo').setInputFiles({ name: 'logo.png', mimeType: 'image/png', buffer: makePng(300) })
  await expect(page.getByTestId('qr-ecc')).toBeDisabled()
  await expect(page.getByTestId('qr-preview').locator('svg image')).toHaveCount(1)
  await expect.poll(() => scanPng(page)).toBe('https://www.cutbg.org/qr-code-generator')
  await page.getByTestId('qr-logo-remove').click()
  await expect(page.getByTestId('qr-ecc')).toBeEnabled()
  await expect(page.getByTestId('qr-preview').locator('svg image')).toHaveCount(0)
})

test('warns about inverted colors and refuses data that does not fit', async ({ page }) => {
  await open(page, '/qr-code-generator')
  await page.getByTestId('qr-url').fill('cutbg.org')
  await expect(page.getByTestId('qr-color-warn')).toHaveCount(0)
  await page.getByTestId('qr-fg').fill('#ffffff')
  await page.getByTestId('qr-bg').fill('#000000')
  await expect(page.getByTestId('qr-color-warn')).toBeVisible()

  await page.getByTestId('qr-tab-text').click()
  await page.getByTestId('qr-text').fill('x'.repeat(3000))
  await expect(page.locator('main [role="alert"]')).toBeVisible()
  await expect(page.locator('main a[download]')).toHaveCount(0)
})

test('works on a phone: preview and download right under the fields', async ({ browser }) => {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true })
  await ctx.route(/stats\.babyfooddiary\.com/, (r) => r.fulfill({ status: 204, body: '' }))
  const page = await ctx.newPage()
  await open(page, '/qr-code-generator')
  await page.getByTestId('qr-url').fill('cutbg.org')
  const field = await page.getByTestId('qr-url').boundingBox()
  const preview = await page.getByTestId('qr-preview').boundingBox()
  const png = await page.getByTestId('qr-download-png').boundingBox()
  expect(preview!.y).toBeGreaterThan(field!.y)
  expect(png!.y).toBeGreaterThan(preview!.y)
  // ничего не вылезает за ширину экрана
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390)
  await ctx.close()
})
