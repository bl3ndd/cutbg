import { readFileSync } from 'node:fs'
import { test, expect } from './base'
import { makePng } from '../fixture'

// Сайтовые страницы (about/privacy/contact/alternatives) раньше были English-only
// (defineI18nRoute(false)), а DropZone и футер — с захардкоженным английским.
const SITE = 'https://www.cutbg.org'
const frag = (loc: string) =>
  JSON.parse(readFileSync(new URL(`../../i18n/locales/${loc}.json`, import.meta.url), 'utf8')).ui.site
const en = frag('en')
const fr = frag('fr')
const ja = frag('ja')
const es = frag('es')
const de = frag('de')

test('/fr/privacy на французском, со своим canonical и lang', async ({ page }) => {
  await page.goto('/fr/privacy')
  await expect(page.locator('h1')).toHaveText(fr.privacy.h1)
  await expect(page.locator('html')).toHaveAttribute('lang', /^fr/)
  await expect(page).toHaveTitle(new RegExp(fr.privacy.metaTitle))
  await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', fr.privacy.metaDesc)
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', `${SITE}/fr/privacy`)
  await expect(page.getByText(fr.privacy.never)).toBeVisible()
  await expect(page.getByText(en.privacy.uploadTitle)).toHaveCount(0)
  // Ссылка на контакты остаётся в локали
  await expect(page.locator('.article a', { hasText: fr.privacy.contactLink })).toHaveAttribute('href', '/fr/contact')
})

test('/ja/about на японском', async ({ page }) => {
  await page.goto('/ja/about')
  await expect(page.locator('h1')).toHaveText(ja.about.h1)
  await expect(page).toHaveTitle(ja.about.metaTitle)
  await expect(page.locator('.article strong', { hasText: ja.about.inBrowser })).toBeVisible()
  await expect(page.getByRole('heading', { name: ja.about.whyTitle })).toBeVisible()
  await expect(page.getByText(en.about.whyTitle)).toHaveCount(0)
})

test('/de/contact: адрес почты цел (@ не съеден vue-i18n)', async ({ page }) => {
  await page.goto('/de/contact')
  await expect(page.locator('h1')).toHaveText(de.contact.h1)
  await expect(page.locator('a[href="mailto:hello@cutbg.org"]')).toHaveText('hello@cutbg.org')
})

test('/es/alternatives/tinypng на испанском, включая таблицу сравнения', async ({ page }) => {
  await page.goto('/es/alternatives/tinypng')
  await expect(page.locator('h1')).toHaveText(es.alt.h1.replace('{competitor}', 'TinyPNG'))
  await expect(page).toHaveTitle(`${es.alt.metaTitle.replace('{competitor}', 'TinyPNG')} | cutbg`)
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', `${SITE}/es/alternatives/tinypng`)
  await expect(page.locator('tbody tr').first().locator('td').first()).toHaveText(es.alts.tinypng.rows[0].label)
  await expect(page.getByText(es.alts.tinypng.intro)).toBeVisible()
  // CTA ведёт на испанский тул
  await expect(page.locator('a[href="/es/compress-image"]').first()).toBeVisible()
  const ld = (await page.locator('script[type="application/ld+json"]').allTextContents()).map((s) => JSON.parse(s))
  const faq = ld.find((x) => x['@type'] === 'FAQPage')
  expect(faq.mainEntity[0].name).toBe(es.alts.tinypng.faq[0].q)
})

test('английские /about и /alternatives/remove-bg не изменились', async ({ page }) => {
  await page.goto('/about')
  await expect(page.locator('h1')).toHaveText('About cutbg')
  await expect(page).toHaveTitle('About cutbg — Free, Private, In-Browser Image Tools')
  await page.goto('/alternatives/remove-bg')
  await expect(page.locator('h1')).toHaveText('A free, private remove.bg alternative')
  await expect(page.locator('tbody tr').first().locator('td').first()).toHaveText('Price')
})

test('футер на /fr ведёт на французские about/privacy/alternatives', async ({ page }) => {
  await page.goto('/fr')
  const footer = page.locator('footer')
  await expect(footer.getByRole('link', { name: fr.nav.privacy })).toHaveAttribute('href', '/fr/privacy')
  await expect(footer.getByRole('link', { name: fr.nav.about })).toHaveAttribute('href', '/fr/about')
  await expect(footer.getByRole('link', { name: 'TinyPNG' })).toHaveAttribute('href', '/fr/alternatives/tinypng')
  await expect(footer.getByText(fr.nav.freeAltTo)).toBeVisible()
})

// Ни одна страница не оставляет дефолтный cta, но дефолтный changeLabel использует
// jpg-to-pdf: после выбора файла кнопка показывает подпись DropZone по умолчанию.
// Если странице когда-нибудь передадут свой change-label — тест надо перенести.
for (const [path, expected] of [
  ['/jpg-to-pdf', en.dropzone.change],
  ['/fr/jpg-to-pdf', fr.dropzone.change],
] as const) {
  test(`DropZone: дефолтная подпись «выбрать другое» на ${path}`, async ({ page }) => {
    await page.goto(path)
    const button = page.locator('main label span').first()
    await expect(button).toBeVisible()
    const cta = (await button.textContent())!.trim()
    await page.setInputFiles('input[type=file]', { name: 'a.png', mimeType: 'image/png', buffer: makePng(64) })
    await expect(button).not.toHaveText(cta, { timeout: 20000 })
    await expect(button).toHaveText(expected, { timeout: 20000 })
  })
}
