import { existsSync, readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
// @ts-expect-error — .mjs без типов
import { KEYS, MODEL, libVersion } from '../../scripts/fetch-bg-model.mjs'
import { BG_CONFIG, BG_MODEL_DIR, BG_MODEL_VERSION, bgModelPublicPath } from '../../utils/bgModel'

describe('self-hosted bg model', () => {
  it('путь к модели совпадает с установленной версией @imgly/background-removal', () => {
    // Иначе при обновлении библиотеки она пойдёт за файлами старой версии.
    expect(BG_MODEL_VERSION).toBe(libVersion())
  })

  it('скрипт качает ровно ту модель, что просит тул, и cpu-вариант ORT', () => {
    expect(MODEL).toBe(BG_CONFIG.model)
    expect(KEYS).toEqual([
      `/models/${BG_CONFIG.model}`,
      '/onnxruntime-web/ort-wasm-simd-threaded.wasm',
      '/onnxruntime-web/ort-wasm-simd-threaded.mjs',
    ])
  })

  it('publicPath абсолютный и под /bg-model/<версия>/', () => {
    expect(bgModelPublicPath('https://www.cutbg.org')).toBe(`https://www.cutbg.org/bg-model/${BG_MODEL_VERSION}/`)
    expect(BG_MODEL_DIR).toBe(`/bg-model/${BG_MODEL_VERSION}/`)
  })

  it('vercel.json: /bg-model/* кешируются навсегда', () => {
    const { headers } = JSON.parse(readFileSync('vercel.json', 'utf8'))
    const rule = headers.find((h: { source: string }) => h.source === '/bg-model/(.*)')
    expect(rule.headers).toContainEqual({ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' })
  })

  it('бинарники модели не в git', () => {
    expect(readFileSync('.gitignore', 'utf8')).toMatch(/^public\/bg-model$/m)
  })

  it.runIf(existsSync(`public${BG_MODEL_DIR}resources.json`))('скачанный resources.json содержит только нужное', () => {
    const res = JSON.parse(readFileSync(`public${BG_MODEL_DIR}resources.json`, 'utf8'))
    expect(Object.keys(res)).toEqual(KEYS)
  })
})
