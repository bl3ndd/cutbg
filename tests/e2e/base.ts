import { test as base } from '@playwright/test'

export { expect, type Page } from '@playwright/test'

// Аналитика — только свой Umami. В тестах его трекер и эндпоинт глушим: не зависим
// от сети и не шлём тестовые события в боевую статистику. Тесты, которым нужны
// события, подкладывают свой window.umami через addInitScript.
export const test = base.extend({
  context: async ({ context }, use) => {
    await context.route(/stats\.babyfooddiary\.com\/s\.js/, (r) =>
      r.fulfill({ status: 200, contentType: 'text/javascript', body: '' }),
    )
    await context.route(/stats\.babyfooddiary\.com\/api\//, (r) => r.fulfill({ status: 204, body: '' }))
    await use(context)
  },
})
