import { test, expect } from './base'
import { makePng } from '../fixture'

// Модель и wasm ORT отдаются со своего домена (/bg-model/<версия>/, качаются при сборке),
// а не с staticimgly.com: его режут VPN и блокировщики (Umami, 11.2026 — «Failed to fetch»).
// CDN imgly здесь заблокирован: обрезка обязана пройти целиком на своих файлах.
test('remove-background: модель с /bg-model/, CDN imgly заблокирован — результат готов', async ({ page, context }) => {
  test.setTimeout(240_000)
  const cdn: string[] = []
  const own: string[] = []
  await context.route(/staticimgly\.com/, (route) => {
    cdn.push(route.request().url())
    return route.abort()
  })
  // Запросы из воркера видны на уровне контекста.
  context.on('request', (r) => {
    if (r.url().includes('/bg-model/')) own.push(r.url())
  })
  await page.goto('/remove-background')
  await page.locator('input[type="file"]').setInputFiles({ name: 'sample.png', mimeType: 'image/png', buffer: makePng(256) })
  const dl = page.locator('main a[download]')
  await expect(dl).toBeVisible({ timeout: 200_000 })
  await expect(page.getByTestId('bg-error')).toHaveCount(0)
  await expect(dl).toHaveAttribute('download', 'sample-nobg.png')
  // Результат — настоящий PNG.
  const sig = await dl.evaluate(async (a: HTMLAnchorElement) => {
    const b = new Uint8Array(await (await fetch(a.href)).arrayBuffer())
    return Array.from(b.slice(1, 4))
  })
  expect(String.fromCharCode(...sig)).toBe('PNG')
  expect(cdn).toEqual([])
  expect(own.some((u) => u.endsWith('/resources.json'))).toBe(true)
  // 11 кусков модели + 3 wasm + 1 mjs
  expect(new Set(own.filter((u) => /\/[0-9a-f]{64}$/.test(u))).size).toBe(15)
})
