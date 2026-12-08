import jsQR from 'jsqr'
import { test, expect } from './base'

// /donate перенесён с qrafty.cutbg.org: те же 4 кошелька, QR каждого читается в свой адрес.
test('donate: wallets with scannable QR and copy, linked from the footer', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write'])
  await page.goto('/')
  await page.locator('footer a[href="/donate"]').click()
  await expect(page).toHaveURL(/\/donate$/)
  const cards = page.getByTestId('donate-wallet')
  await expect(cards).toHaveCount(4)
  for (const card of await cards.all()) {
    const address = (await card.locator('p.mono').textContent())!.trim()
    const px = await card.locator('svg').evaluate(async (svg) => {
      const img = new Image()
      img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg.outerHTML)
      await img.decode()
      const c = document.createElement('canvas')
      c.width = c.height = 300
      const ctx = c.getContext('2d')!
      ctx.imageSmoothingEnabled = false
      ctx.drawImage(img, 0, 0, 300, 300)
      return Array.from(ctx.getImageData(0, 0, 300, 300).data)
    })
    expect(jsQR(Uint8ClampedArray.from(px), 300, 300)?.data).toBe(address)
  }
  await cards.first().getByRole('button').click()
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe('TEEjyTXx8x194uEQqtzgsXg9xF44P5LAaW')
})
