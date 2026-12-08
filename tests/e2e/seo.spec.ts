import { readFileSync } from 'node:fs'
import { test, expect, type Page } from './base'
import { faqs } from '../../utils/faq'
import { makePng } from '../fixture'

const SITE = 'https://www.cutbg.org'
const es = JSON.parse(readFileSync(new URL('../../i18n/locales/es.json', import.meta.url), 'utf8'))

async function jsonLd(page: Page) {
  const raw = await page.locator('script[type="application/ld+json"]').allTextContents()
  return raw.map((s) => JSON.parse(s))
}
const metaContent = (page: Page, sel: string) => page.locator(`meta[${sel}]`).first().getAttribute('content')

// te() не видит массивы в vue-i18n 11 — из-за этого все локали отдавали английский FAQ.
test('/es/remove-background FAQ и FAQPage JSON-LD на испанском', async ({ page }) => {
  await page.goto('/es/remove-background')
  const firstEs = es.faq['remove-background'][0].q
  const firstEn = faqs['remove-background'][0].q
  await expect(page.locator('dt').first()).toHaveText(firstEs)
  await expect(page.getByText(firstEn)).toHaveCount(0)
  const faq = (await jsonLd(page)).find((x) => x['@type'] === 'FAQPage')
  expect(faq.mainEntity[0].name).toBe(firstEs)
})

// Для vi/ko/th/zh раньше не было половины FAQ — проверяем один из дозалитых.
for (const loc of ['vi', 'ko', 'th', 'zh']) {
  test(`/${loc}/compress-image FAQ не английский`, async ({ page }) => {
    await page.goto(`/${loc}/compress-image`)
    await expect(page.locator('dt').first()).toBeVisible()
    await expect(page.getByText(faqs['compress-image'][0].q)).toHaveCount(0)
  })
}

test('og/twitter берут title/description самой страницы, а не главной', async ({ page }) => {
  await page.goto('/')
  const homeOg = await metaContent(page, 'property="og:title"')
  for (const path of ['/es/compress-image-to-100kb', '/resize-image-instagram-post', '/blog', '/about', '/alternatives/remove-bg']) {
    await page.goto(path)
    const title = (await page.title()).replace(/\s*[|—]\s*cutbg$/, '')
    const og = await metaContent(page, 'property="og:title"')
    expect(og, path).not.toBe(homeOg)
    expect(og, path).toBe(title)
    expect(await metaContent(page, 'name="twitter:title"'), path).toBe(title)
    expect(await metaContent(page, 'property="og:description"'), path).toBe(await metaContent(page, 'name="description"'))
    // og:url ровно один
    await expect(page.locator('meta[property="og:url"]'), path).toHaveCount(1)
  }
})

test('WebApplication только на тулах, breadcrumb ведёт на главную своей локали', async ({ page }) => {
  await page.goto('/es/crop-image')
  let ld = await jsonLd(page)
  expect(ld.some((x) => x['@type'] === 'WebApplication')).toBe(true)
  const bc = ld.find((x) => x['@type'] === 'BreadcrumbList')
  expect(bc.itemListElement[0].item).toBe(`${SITE}/es`)

  await page.goto('/es/blog')
  ld = await jsonLd(page)
  expect(ld.some((x) => x['@type'] === 'WebApplication')).toBe(false)
  const bc2 = ld.find((x) => x['@type'] === 'BreadcrumbList')
  expect(bc2.itemListElement[1].name).toBe(es.blog.metaTitle.replace(/\s*[|—]\s*cutbg$/, ''))
})

for (const p of ['about', 'privacy', 'contact']) {
  test(`/${p} имеет canonical`, async ({ page }) => {
    await page.goto(`/${p}`)
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', `${SITE}/${p}`)
    await expect(page.locator('link[rel="canonical"]')).toHaveCount(1)
  })
}

test('ссылки внутри статьи на /es/blog ведут на испанские страницы', async ({ page }) => {
  await page.goto('/es/blog')
  const first = page.locator('a[href^="/es/blog/"]').first()
  await page.goto((await first.getAttribute('href'))!)
  const hrefs = await page.locator('.article a[href^="/"]').evaluateAll((els) => els.map((e) => e.getAttribute('href')!))
  expect(hrefs.length).toBeGreaterThan(0)
  for (const h of hrefs) expect(h.startsWith('/es/') || /^\/(about|privacy|contact|alternatives)/.test(h), h).toBe(true)
})

// Модель (~56 МБ) отдаётся со своего домена (/bg-model/) — здесь её рвём. Проверяем путь ошибки:
// раньше упавший init мемоизировался навсегда и спиннер/ошибка оставались до перезагрузки.
test('remove-background: сбой загрузки движка → ошибка с ретраем, ретрай качает заново', async ({ page, context }) => {
  let resourceHits = 0
  await context.route(/\/bg-model\//, (route) => {
    if (route.request().url().includes('resources.json')) resourceHits++
    return route.abort()
  })
  await page.goto('/remove-background')
  const input = page.locator('input[type="file"]')
  await input.setInputFiles({ name: 'sample.png', mimeType: 'image/png', buffer: makePng(64) })
  const err = page.getByTestId('bg-error')
  await expect(err).toBeVisible({ timeout: 20000 })
  await expect(err).toHaveText(/download the background-removal model.*VPN or content blocker/i)
  // В аналитику уходит причина сбоя, а не только общий текст на экране.
  await expect(page.locator('main [role="alert"]')).toHaveAttribute('data-track-message', /^engine download: \S/)
  const retry = page.getByTestId('bg-retry')
  await expect(retry).toBeVisible()
  const before = resourceHits
  await retry.click()
  await expect(retry).toBeVisible({ timeout: 20000 })
  // Новый воркер = свежий init: запрос к resources.json ушёл снова, а не вернулся мемо-ошибкой.
  expect(resourceHits).toBeGreaterThan(before)
  // Спиннер не висит: дропзона снова принимает файлы.
  await expect(input).toBeEnabled()
})

// CDN подвис: ни байта, ни ошибки. Раньше промис висел вечно, а занятая дропзона
// не принимала новый файл — только перезагрузка. Сторож рвёт загрузку через 45 с.
test('remove-background: подвисшая загрузка модели → ошибка с ретраем', async ({ page, context }) => {
  await context.route(/\/bg-model\//, () => {}) // никогда не отвечаем
  await page.clock.install()
  await page.goto('/remove-background')
  await page.locator('input[type="file"]').setInputFiles({ name: 'sample.png', mimeType: 'image/png', buffer: makePng(64) })
  await page.waitForTimeout(500)
  await expect(page.getByTestId('bg-error')).toHaveCount(0)
  await page.clock.fastForward(46_000)
  await expect(page.getByTestId('bg-error')).toBeVisible({ timeout: 10000 })
  await expect(page.getByTestId('bg-retry')).toBeVisible()
  await expect(page.locator('input[type="file"]')).toBeEnabled()
})

test('remove-background: нечитаемый файл → понятная ошибка без вечного спиннера', async ({ page }) => {
  await page.goto('/remove-background')
  await page.locator('input[type="file"]').setInputFiles({ name: 'x.png', mimeType: 'image/png', buffer: Buffer.from('not an image') })
  await expect(page.getByTestId('bg-error')).toHaveText(/couldn't be read/i, { timeout: 15000 })
  await expect(page.getByTestId('bg-retry')).toHaveCount(0)
})
