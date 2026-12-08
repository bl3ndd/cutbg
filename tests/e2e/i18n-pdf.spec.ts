import { test, expect } from './base'
import { PDFDocument, PDFHexString } from 'pdf-lib'

// Интерактивный UI PDF-тулов (кнопки, подписи, статусы, ошибки) — на языке страницы.
const pdfFile = (name: string, buffer: Buffer) => ({ name, mimeType: 'application/pdf', buffer })

async function makePdf(pages: number): Promise<Buffer> {
  const d = await PDFDocument.create()
  for (let i = 0; i < pages; i++) d.addPage([200, 200])
  return Buffer.from(await d.save())
}

// /Encrypt с нулевыми O/U — «запароленный» и для pdf-lib, и для pdf.js.
async function encryptedPdf(): Promise<Buffer> {
  const d = await PDFDocument.create()
  d.addPage([200, 200])
  const zeros = PDFHexString.of('00'.repeat(32))
  d.context.trailerInfo.Encrypt = d.context.register(
    d.context.obj({ Filter: 'Standard', V: 1, R: 2, Length: 40, P: -44, O: zeros, U: zeros }),
  )
  d.context.trailerInfo.ID = d.context.obj([PDFHexString.of('00'.repeat(16)), PDFHexString.of('00'.repeat(16))])
  return Buffer.from(await d.save({ useObjectStreams: false }))
}

test('de/merge-pdf shows German controls and result', async ({ page }) => {
  await page.goto('/de/merge-pdf')
  await expect(page.getByText('PDFs auswählen')).toBeVisible()
  await page.setInputFiles('input[type=file]', [pdfFile('a.pdf', await makePdf(1)), pdfFile('b.pdf', await makePdf(2))])
  await expect(page.getByText('Zusammengeführtes PDF herunterladen')).toBeVisible({ timeout: 20000 })
  await expect(page.getByText('2 PDFs ausgewählt', { exact: false })).toBeVisible()
  await expect(page.getByText('1 PDF, 3 Seiten')).toBeVisible()
  await expect(page.getByText('Andere PDFs')).toBeVisible()
  await expect(page.getByText(/Download merged PDF|selected — merged/)).toHaveCount(0)
})

test('id/compress-pdf shows Indonesian controls and the already-compact notice', async ({ page }) => {
  await page.goto('/id/compress-pdf')
  await expect(page.getByText('Pilih PDF')).toBeVisible()
  await page.setInputFiles('input[type=file]', pdfFile('text.pdf', await makePdf(2)))
  await expect(page.getByText(/PDF ini sudah ringkas/)).toBeVisible({ timeout: 30000 })
  await expect(page.getByLabel('Kompresi')).toBeVisible()
  await expect(page.locator('option[value=recommended]')).toHaveText('Disarankan')
  await expect(page.locator('option[value=less]')).toHaveText('Rendah (kualitas lebih baik)')
  await expect(page.getByText(/rasterising it would not/)).toHaveCount(0)
})

test('es/split-pdf reports an encrypted PDF in Spanish', async ({ page }) => {
  await page.goto('/es/split-pdf')
  await page.setInputFiles('input[type=file]', pdfFile('locked.pdf', await encryptedPdf()))
  const err = page.locator('p.error')
  await expect(err).toContainText('protegido con contraseña', { timeout: 30000 })
  await expect(err).not.toContainText(/password-protected/i)
  await expect(page.getByRole('button', { name: 'Dividir en páginas' })).toBeVisible()
})

test('ja/merge-pdf names the locked file in a translated error', async ({ page }) => {
  await page.goto('/ja/merge-pdf')
  await page.setInputFiles('input[type=file]', [pdfFile('a.pdf', await makePdf(1)), pdfFile('locked.pdf', await encryptedPdf())])
  const err = page.locator('p.error')
  await expect(err).toContainText('「locked.pdf」：このPDFはパスワードで保護されている', { timeout: 30000 })
})

test('ru/delete-pdf-pages translates range errors and the result', async ({ page }) => {
  await page.goto('/ru/delete-pdf-pages')
  await page.setInputFiles('input[type=file]', pdfFile('doc.pdf', await makePdf(3)))
  await expect(page.getByText('Страниц: 3')).toBeVisible({ timeout: 20000 })
  await page.getByPlaceholder('напр. 2,5-7').fill('9')
  await page.getByRole('button', { name: 'Удалить страницы' }).click()
  await expect(page.locator('p.error')).toHaveText('Страница 9 вне диапазона (1–3).')
  await page.getByPlaceholder('напр. 2,5-7').fill('2')
  await page.getByRole('button', { name: 'Удалить страницы' }).click()
  await expect(page.getByText('Осталось страниц: 2')).toBeVisible({ timeout: 20000 })
  await expect(page.getByText('Скачать PDF')).toBeVisible()
})

test('fr/add-page-numbers translates positions and the result', async ({ page }) => {
  await page.goto('/fr/add-page-numbers')
  await page.setInputFiles('input[type=file]', pdfFile('doc.pdf', await makePdf(2)))
  await expect(page.getByText('Numéros ajoutés sur 2 pages')).toBeVisible({ timeout: 20000 })
  await expect(page.locator('option[value=bottom-center]')).toHaveText('en bas au centre')
  // гайд под тулом тоже упоминает эту опцию — проверяем именно чекбокс
  await expect(page.locator('label', { hasText: 'Afficher le total (1 / N)' })).toBeVisible()
})

// Английская версия не изменилась.
test('en/delete-pdf-pages keeps English text', async ({ page }) => {
  await page.goto('/delete-pdf-pages')
  await page.setInputFiles('input[type=file]', pdfFile('doc.pdf', await makePdf(3)))
  await expect(page.getByText('3 pages', { exact: true })).toBeVisible({ timeout: 20000 })
  await page.getByPlaceholder('e.g. 2,5-7').fill('1-2')
  await page.getByRole('button', { name: 'Delete pages' }).click()
  await expect(page.getByText('1 page left')).toBeVisible({ timeout: 20000 })
})

test('merge-pdf: the file name is shown to the user but never sent to analytics', async ({ page }) => {
  // Трекер Umami в тестах заглушён (base.ts) — ловим, что plugins/analytics отдал бы в него.
  await page.addInitScript(() => {
    const sent: any[] = ((window as any).__umami = [])
    ;(window as any).umami = { track: (f: (p: object) => object) => sent.push(f({})) }
  })
  await page.goto('/merge-pdf')
  await page.setInputFiles('input[type=file]', [
    pdfFile('a.pdf', await makePdf(1)),
    pdfFile('passport_ivanov.pdf', await encryptedPdf()),
  ])
  await expect(page.locator('p.error')).toContainText('passport_ivanov.pdf', { timeout: 30000 })
  const sent = await page.waitForFunction(() => {
    const ev = ((window as any).__umami as any[]).find((p) => p.name === 'tool_error')
    return ev ? JSON.stringify(ev.data) : null
  }, null, { timeout: 10000 })
  const params = (await sent.jsonValue()) as string
  expect(params).toMatch(/password-protected/i)
  expect(params).not.toContain('ivanov')
})
