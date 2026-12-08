import { test, expect } from './base'
import exifr from 'exifr'
import { exifApp1 } from '../fixture'

test('remove-metadata strips GPS and camera tags and verifies the result', async ({ page }) => {
  await page.goto('/remove-metadata')
  const raw = Buffer.from(await page.evaluate(async () => {
    const c = new OffscreenCanvas(400, 300), x = c.getContext('2d')!
    x.fillStyle = '#4af'; x.fillRect(0, 0, 400, 300)
    const bl = await c.convertToBlob({ type: 'image/jpeg' })
    return [...new Uint8Array(await bl.arrayBuffer())]
  }))
  const jpg = Buffer.concat([raw.subarray(0, 2), exifApp1(), raw.subarray(2)])
  expect((await exifr.gps(jpg))?.latitude).toBeCloseTo(55.75)

  await page.setInputFiles('input[type=file]', { name: 'photo.jpg', mimeType: 'image/jpeg', buffer: jpg })
  const a = page.locator('a[download]').first()
  await expect(a).toBeVisible({ timeout: 20000 })
  await expect(page.getByText(/verified/i).first()).toBeVisible()

  const href = (await a.getAttribute('href'))!
  const out = Buffer.from(await page.evaluate(async (h) => [...new Uint8Array(await (await fetch(h)).arrayBuffer())], href))
  expect(await exifr.gps(out).catch(() => null)).toBeFalsy()
  const left = await exifr.parse(out, { tiff: true, gps: true }).catch(() => null)
  expect(left?.Make).toBeUndefined()
  expect(left?.Model).toBeUndefined()
})
