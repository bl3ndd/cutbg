import { defineConfig } from '@playwright/test'

// PORT — чтобы параллельные прогоны (разные чекауты) не дрались за 3000.
// PW_EXECUTABLE — свой Chromium, когда версия Playwright не совпадает со скачанным браузером.
// PW_SKIP_BUILD — гонять по уже собранному .output, без повторного generate.
const PORT = Number(process.env.PORT) || 3000
const BASE = `http://localhost:${PORT}`

export default defineConfig({
  testDir: 'tests/e2e',
  timeout: 40000,
  // Один dev-сервер + тяжёлые canvas/WASM-тесты — много воркеров создают ложные
  // таймауты. 2 воркера держат прогон стабильным без заметной потери скорости.
  fullyParallel: true,
  workers: 2,
  reporter: 'list',
  use: {
    baseURL: BASE,
    launchOptions: process.env.PW_EXECUTABLE ? { executablePath: process.env.PW_EXECUTABLE } : undefined,
  },
  // Тестим прод-билд (пре-рендер), а не dev — стабильно и репрезентативно.
  webServer: {
    command: process.env.PW_SKIP_BUILD ? 'node tests/serve.mjs' : 'npm run generate && node tests/serve.mjs',
    url: BASE,
    env: { ...process.env, PORT: String(PORT) } as Record<string, string>,
    reuseExistingServer: !process.env.CI,
    timeout: 240000,
  },
})
