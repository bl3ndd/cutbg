import { test, expect } from './base'
import { makePng } from '../fixture'

// После результата «Скачать» должна быть на экране. На ноутбуке 1366×768 (вьюпорт 1366×657 в Edge)
// кнопка стояла на y≈728–776, докрутка работала только на телефоне — 35% получивших вырез уходили
// без скачивания (Umami, 23–30.11.2026). На большом мониторе всё и так видно — страница не дёргается.
const CASES = [
  { name: 'laptop 1366×657', opts: { viewport: { width: 1366, height: 657 } }, scrolls: true },
  { name: 'phone 390×844', opts: { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true }, scrolls: true },
  { name: 'monitor 1920×1080', opts: { viewport: { width: 1920, height: 1080 } }, scrolls: false },
]

for (const c of CASES) {
  test(`remove-background: «Скачать» в видимой области после результата — ${c.name}`, async ({ browser }) => {
    test.setTimeout(240_000)
    const ctx = await browser.newContext({ ...c.opts, reducedMotion: 'reduce' })
    await ctx.route(/stats\.babyfooddiary\.com/, (r) => r.fulfill({ status: 204, body: '' }))
    await ctx.addInitScript(() => {
      const sent: any[] = ((window as any).__umami = [])
      ;(window as any).umami = { track: (f: (p: object) => object) => sent.push(f({ url: '/' })) }
    })
    const page = await ctx.newPage()
    // th — самый длинный текст под рядом цветов, и это основной трафик тула.
    await page.goto('/th/remove-background')
    await page.locator('input[type="file"]').setInputFiles({ name: 'a.png', mimeType: 'image/png', buffer: makePng(512) })
    const dl = page.locator('main a[download]')
    await expect(dl).toBeAttached({ timeout: 200_000 })
    await expect(dl).toBeInViewport({ ratio: 1 })
    const y = await page.evaluate(() => scrollY)
    if (c.scrolls) expect(y).toBeGreaterThan(0)
    else expect(y).toBe(0)

    if (c.name.startsWith('laptop')) {
      // Правый клик по вырезу — одно событие result_contextmenu на результат, только tool/locale.
      const img = page.getByTestId('bg-result-img')
      await img.dispatchEvent('contextmenu')
      await img.dispatchEvent('contextmenu')
      await expect
        .poll(() => page.evaluate(() => (window as any).__umami.filter((p: any) => p.name === 'result_contextmenu')))
        .toEqual([expect.objectContaining({ data: { tool: 'remove-background', locale: 'th' } })])
    }
    await ctx.close()
  })
}
