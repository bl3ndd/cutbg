import { test, expect } from './base'
import { makePng } from '../fixture'

// Интерактивный UI картиночных тулов (кнопки, подписи, статусы, ошибки) локализован —
// на локали не должно оставаться английских контролов.
const upload = { name: 'sample.png', mimeType: 'image/png', buffer: makePng(128) }

test('/id/compress-image: controls and result are in Indonesian', async ({ page }) => {
  await page.goto('/id/compress-image')
  await expect(page.getByText('Pilih gambar').first()).toBeVisible()
  await expect(page.getByLabel('Sisi maks. (px)')).toBeVisible()
  await expect(page.getByText('Kualitas').first()).toBeVisible()
  await expect(page.getByText('Max side (px)')).toHaveCount(0)
  await page.setInputFiles('input[type=file]', upload)
  const dl = page.locator('a[download]').first()
  await expect(dl).toBeVisible({ timeout: 20000 })
  await expect(dl).toContainText('Unduh hasil kompres')
  await expect(page.getByText('Asli', { exact: true })).toBeVisible()
  await expect(page.getByText('Hemat', { exact: true })).toBeVisible()
  await expect(page.getByText('Original', { exact: true })).toHaveCount(0)
})

test('/es/watermark-image: controls are in Spanish and the download works', async ({ page }) => {
  await page.goto('/es/watermark-image')
  await page.setInputFiles('input[type=file]', upload)
  await expect(page.locator('label', { hasText: 'Opacidad' })).toBeVisible({ timeout: 20000 })
  await expect(page.getByText('Texto', { exact: true })).toBeVisible()
  await expect(page.getByPlaceholder('Tu marca de agua')).toBeVisible()
  await expect(page.locator('label', { hasText: 'Repetir en toda la imagen' })).toBeVisible()
  await expect(page.locator('select option[value="bottom-right"]')).toHaveText('abajo a la derecha')
  await expect(page.locator('label', { hasText: 'Opacity' })).toHaveCount(0)
  await page.getByRole('button', { name: /^descargar$/i }).click()
  await expect(page.locator('a[download]').first()).toBeVisible({ timeout: 20000 })
  await expect(page.locator('p.error')).toHaveCount(0)
})

test('/ja/resize-image: localized resize button works', async ({ page }) => {
  await page.goto('/ja/resize-image')
  await page.setInputFiles('input[type=file]', upload)
  // exact: тот же текст есть в гайде под тулом (strict mode ловил 2 элемента — флак)
  await expect(page.getByText('縦横比を固定', { exact: true })).toBeVisible({ timeout: 20000 })
  await page.getByRole('button', { name: 'リサイズ' }).click()
  await expect(page.locator('a[download]').first()).toBeVisible({ timeout: 20000 })
})

// Ошибки из utils (decodeImage) тоже переводятся, а не всплывают английским message.
test('/es/rotate-image: unreadable file shows a Spanish error', async ({ page }) => {
  await page.goto('/es/rotate-image')
  await page.setInputFiles('input[type=file]', { name: 'x.png', mimeType: 'image/png', buffer: Buffer.from('not an image') })
  await expect(page.locator('p.error')).toContainText('No se pudo leer esta imagen', { timeout: 15000 })
})
