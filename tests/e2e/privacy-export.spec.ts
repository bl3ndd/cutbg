import { test, expect } from './base'
import exifr from 'exifr'
import { exifApp1, makeNoisyPng } from '../fixture'

// Фидбек с Reddit (11.11.2026): паспорт/виза США ≤ 240 КБ, GPS не должен уезжать в «уже влезающем»
// файле, «работает офлайн» должно быть правдой.

async function smallJpeg(page: import('./base').Page, gps: boolean) {
  const raw = Buffer.from(await page.evaluate(async () => {
    const c = new OffscreenCanvas(400, 300), x = c.getContext('2d')!
    x.fillStyle = '#4af'; x.fillRect(0, 0, 400, 300)
    const bl = await c.convertToBlob({ type: 'image/jpeg', quality: 0.9 })
    return [...new Uint8Array(await bl.arrayBuffer())]
  }))
  return gps ? Buffer.concat([raw.subarray(0, 2), exifApp1(), raw.subarray(2)]) : raw
}
const fetchHref = async (page: import('./base').Page, href: string) =>
  Buffer.from(await page.evaluate(async (h) => [...new Uint8Array(await (await fetch(h)).arrayBuffer())], href))

test('compress-to-size never hands back a photo that still carries GPS', async ({ page }) => {
  await page.goto('/compress-image-to-250kb')
  const jpg = await smallJpeg(page, true)
  expect(jpg.length).toBeLessThan(250_000)
  expect((await exifr.gps(jpg))?.latitude).toBeCloseTo(55.75)
  await page.setInputFiles('input[type=file]', { name: 'passport.jpg', mimeType: 'image/jpeg', buffer: jpg })
  const a = page.locator('a[download]').first()
  await expect(a).toBeVisible({ timeout: 20000 })
  await expect(page.getByTestId('meta-removed')).toBeVisible()
  const out = await fetchHref(page, (await a.getAttribute('href'))!)
  expect(out.length).toBeLessThanOrEqual(250_000)
  expect(out.length).toBeLessThanOrEqual(jpg.length) // stripping GPS must never make the file bigger
  expect(await exifr.gps(out).catch(() => null)).toBeFalsy()
  expect((await exifr.parse(out, { tiff: true }).catch(() => null))?.Make).toBeUndefined()
})

test('stripping GPS from a real-sized photo that already fits does not inflate it', async ({ page }) => {
  await page.goto('/compress-image-to-250kb')
  // ~200 KB noisy JPEG saved at q≈0.8 — re-encoding at 0.92 used to push it to ~249 KB
  const raw = Buffer.from(await page.evaluate(async () => {
    const c = new OffscreenCanvas(1000, 1250), x = c.getContext('2d')!
    const img = x.createImageData(1000, 1250)
    let s = 7; for (let i = 0; i < img.data.length; i += 4) { s = (s * 1103515245 + 12345) & 0x7fffffff; const v = 90 + (s % 60); img.data[i] = v; img.data[i + 1] = v + 20; img.data[i + 2] = 140; img.data[i + 3] = 255 }
    x.putImageData(img, 0, 0)
    for (let q = 0.8; q > 0.3; q -= 0.05) { const bl = await c.convertToBlob({ type: 'image/jpeg', quality: q }); if (bl.size < 240_000) return [...new Uint8Array(await bl.arrayBuffer())] }
    return []
  }))
  expect(raw.length).toBeGreaterThan(50_000)
  const jpg = Buffer.concat([raw.subarray(0, 2), exifApp1(), raw.subarray(2)])
  await page.setInputFiles('input[type=file]', { name: 'photo.jpg', mimeType: 'image/jpeg', buffer: jpg })
  const a = page.locator('a[download]').first()
  await expect(a).toBeVisible({ timeout: 20000 })
  const out = await fetchHref(page, (await a.getAttribute('href'))!)
  expect(out.length).toBeLessThanOrEqual(jpg.length)
  expect(await exifr.gps(out).catch(() => null)).toBeFalsy()
})

test('compress-to-size still passes a clean photo through untouched', async ({ page }) => {
  await page.goto('/compress-image-to-250kb')
  const jpg = await smallJpeg(page, false)
  await page.setInputFiles('input[type=file]', { name: 'clean.jpg', mimeType: 'image/jpeg', buffer: jpg })
  const a = page.locator('a[download]').first()
  await expect(a).toBeVisible({ timeout: 20000 })
  expect((await fetchHref(page, (await a.getAttribute('href'))!)).equals(jpg)).toBe(true)
})

test('passport photo is a 600x600 JPEG under 240 KB, even from a big noisy PNG', async ({ page }) => {
  await page.goto('/resize-image-passport-photo')
  await page.setInputFiles('input[type=file]', { name: 'me.png', mimeType: 'image/png', buffer: makeNoisyPng(1600) })
  const a = page.locator('a[download]').first()
  await expect(a).toBeVisible({ timeout: 30000 })
  await expect(page.getByTestId('under-limit')).toContainText('240')
  expect(await a.getAttribute('download')).toMatch(/\.jpe?g$/)
  const out = await fetchHref(page, (await a.getAttribute('href'))!)
  expect(out.length).toBeLessThanOrEqual(240_000)
  expect([...out.subarray(0, 3)]).toEqual([0xff, 0xd8, 0xff])
  const dims = await page.evaluate(async (h) => { const b = await createImageBitmap(await (await fetch(h)).blob()); return [b.width, b.height] }, (await a.getAttribute('href'))!)
  expect(dims).toEqual([600, 600])
})

test('compress and resize pages tell you to check it in airplane mode, and really work offline once loaded', async ({ page, context }) => {
  for (const path of ['/compress-image', '/resize-image', '/resize-image-passport-photo']) {
    await page.goto(path)
    await expect(page.getByTestId('airplane-check')).toContainText('airplane mode')
  }
  await page.goto('/remove-background')
  await expect(page.getByTestId('airplane-check')).toHaveCount(0)

  await page.goto('/compress-image-to-100kb')
  await expect(page.getByTestId('airplane-check')).toBeVisible()
  await page.waitForLoadState('networkidle')
  await context.setOffline(true)
  await page.setInputFiles('input[type=file]', { name: 'big.png', mimeType: 'image/png', buffer: makeNoisyPng(900) })
  await expect(page.locator('a[download]').first()).toBeVisible({ timeout: 30000 })
  await expect(page.locator('p.error')).toHaveCount(0)
  await context.setOffline(false)
})
