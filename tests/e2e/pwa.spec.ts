import { test, expect, type Page } from './base'
import { makePng } from '../fixture'

// PWA: манифест, офлайн-маршрут в sw.js, share target и кнопка установки.

test('manifest has id, shortcuts, screenshots, share_target — and every file exists', async ({ request }) => {
  const res = await request.get('/manifest.webmanifest')
  expect(res.status()).toBe(200)
  const m = await res.json()
  expect(m.id).toBe('/')
  expect(m.categories).toEqual(expect.arrayContaining(['photo', 'productivity', 'utilities']))
  expect(m.shortcuts.map((s: { url: string }) => s.url)).toEqual(['/remove-background', '/compress-image', '/heic-to-jpg', '/merge-pdf'])
  expect(m.screenshots.filter((s: { form_factor: string }) => s.form_factor === 'narrow')).toHaveLength(2)
  expect(m.screenshots.filter((s: { form_factor: string }) => s.form_factor === 'wide')).toHaveLength(1)
  expect(m.share_target).toMatchObject({ action: '/share', method: 'POST', enctype: 'multipart/form-data' })
  expect(m.share_target.params.files[0].name).toBe('files')
  expect(m.icons.some((i: { purpose?: string }) => i.purpose === 'maskable')).toBe(true)

  const srcs: string[] = [
    ...m.icons.map((i: { src: string }) => i.src),
    ...m.shortcuts.flatMap((s: { icons: { src: string }[]; url: string }) => [s.url, ...s.icons.map((i) => i.src)]),
    ...m.screenshots.map((s: { src: string }) => s.src),
    '/favicon.ico',
    '/favicon.svg',
    '/apple-touch-icon.png',
    '/share',
  ]
  for (const src of srcs) expect((await request.get(src)).status(), src).toBe(200)
})

test('sw.js has the NetworkFirst navigation route and imports the share handler', async ({ request }) => {
  const sw = await (await request.get('/sw.js')).text()
  expect(sw).toContain('cutbg-pages')
  expect(sw).toMatch(/NetworkFirst/)
  // минифицировано: "navigate"===n.mode
  expect(sw).toMatch(/["']navigate["']\s*===\s*\w+\.mode|\.mode\s*===\s*["']navigate["']/)
  expect(sw).toContain('/sw-share.js')
  expect(sw).toContain('/sw-guard.js')
  const share = await request.get('/sw-share.js')
  expect(share.status()).toBe(200)
  expect(await share.text()).toContain('cutbg-share')
})

test('install button stays hidden when the browser offers no install', async ({ page }) => {
  const errors: string[] = []
  page.on('pageerror', (e) => errors.push(e.message))
  await page.goto('/')
  await expect(page.locator('header select')).toBeVisible() // шапка гидрирована
  await expect(page.getByTestId('install-app')).toHaveCount(0)
  expect(errors).toEqual([])
})

async function seedShare(page: Page, files: { name: string; type: string; b64: string }[]) {
  await page.evaluate(async (fs) => {
    await caches.delete('cutbg-share')
    const c = await caches.open('cutbg-share')
    for (const [i, f] of fs.entries()) {
      const bytes = Uint8Array.from(atob(f.b64), (ch) => ch.charCodeAt(0))
      await c.put(`/__share/${i}/${encodeURIComponent(f.name)}`, new Response(bytes, { headers: { 'content-type': f.type } }))
    }
  }, files)
}

test('/share lists shared files and hands them to the chosen tool', async ({ page }) => {
  await page.goto('/')
  await seedShare(page, [{ name: 'photo.png', type: 'image/png', b64: makePng(96).toString('base64') }])
  await page.goto('/share?n=1')
  await expect(page.getByTestId('share-files').locator('li')).toHaveCount(1)
  await expect(page.getByTestId('share-files').locator('img')).toBeVisible()
  await expect(page.getByText('photo.png')).toBeVisible()
  // Только картинка — PDF-тулов нет, HEIC-конвертера тоже.
  await expect(page.locator('a[href*="/merge-pdf?shared=1"]')).toHaveCount(0)
  await expect(page.locator('main a[href*="/heic-to-jpg?shared=1"]')).toHaveCount(0)

  await page.locator('a[href="/compress-image?shared=1"]').click()
  await expect(page.locator('a[download]').first()).toBeVisible({ timeout: 20000 })
  await expect(page.locator('p.error')).toHaveCount(0)
  // Файлы одноразовые: кеш очищен.
  expect(await page.evaluate(() => caches.has('cutbg-share'))).toBe(false)
})

// Прямой заход (не через NuxtLink): при гидрации query на мгновение пропадает.
test('direct load of a tool with ?shared=1 picks the file up', async ({ page }) => {
  await page.goto('/')
  await seedShare(page, [
    { name: 'a.png', type: 'image/png', b64: makePng(64).toString('base64') },
    { name: 'b.png', type: '', b64: makePng(80).toString('base64') },
  ])
  await page.goto('/compress-image?shared=1')
  await expect(page.getByText(/download all as \.zip/i)).toBeVisible({ timeout: 20000 })
})

test('?shared=1 respects accept: a PDF tool ignores a shared image', async ({ page }) => {
  await page.goto('/')
  await seedShare(page, [{ name: 'photo.png', type: 'image/png', b64: makePng(64).toString('base64') }])
  await page.goto('/compress-pdf?shared=1')
  await expect.poll(() => page.evaluate(() => caches.has('cutbg-share'))).toBe(false)
  await expect(page.locator('a[download]')).toHaveCount(0)
  await expect(page.locator('p.error')).toHaveCount(0)
})

// SW шлёт на /share без префикса — страница сама уезжает на язык браузера.
test('/share follows the browser language', async ({ browser }) => {
  const ctx = await browser.newContext({ locale: 'vi-VN' })
  const page = await ctx.newPage()
  await page.goto('/share?n=0')
  await expect(page).toHaveURL(/\/vi\/share\?n=0$/)
  await expect(page.locator('h1')).toHaveText('Đã chia sẻ tới cutbg')
  await ctx.close()
})

test('/share without files shows a friendly empty state', async ({ page }) => {
  await page.goto('/share')
  await expect(page.locator('h1')).toBeVisible()
  await expect(page.getByTestId('share-files')).toHaveCount(0)
  await expect(page.locator('main a[href="/"]')).toBeVisible()
})

test('share page is noindex and kept out of the sitemap', async ({ page, request }) => {
  await page.goto('/share')
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/)
  const sitemap = await (await request.get('/sitemap.xml')).text()
  expect(sitemap).not.toMatch(/\/share</)
})

// Полный путь как на телефоне: multipart POST /share → SW кладёт файл в кеш → 303 на /share.
test('service worker accepts a share_target POST', async ({ page }) => {
  await page.goto('/')
  await page.evaluate(() => navigator.serviceWorker.ready)
  await page.reload()
  await page.waitForFunction(() => !!navigator.serviceWorker.controller)
  const b64 = makePng(80).toString('base64')
  await page.evaluate((b64) => {
    const form = document.createElement('form')
    form.method = 'POST'
    form.action = '/share'
    form.enctype = 'multipart/form-data'
    const input = document.createElement('input')
    input.type = 'file'
    input.name = 'files'
    const dt = new DataTransfer()
    dt.items.add(new File([Uint8Array.from(atob(b64), (c) => c.charCodeAt(0))], 'shared.png', { type: 'image/png' }))
    input.files = dt.files
    form.append(input)
    document.body.append(form)
    form.submit()
  }, b64)
  await expect(page).toHaveURL(/\/share\?n=1$/)
  await expect(page.getByText('shared.png')).toBeVisible()
})
