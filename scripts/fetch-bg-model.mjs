// Модель обрезки фона и рантайм ORT для @imgly/background-removal — со своего домена, а не с
// staticimgly.com: у части посетителей сторонний CDN режут VPN/блокировщики/сеть, и тул падал
// с «Failed to fetch» (Umami, 11.2026). Бинарники (~56 МБ) в git не кладём — качаем при сборке
// в public/bg-model/<версия>/ (gitignore), сверяя размер и sha256 каждого куска с resources.json.
// Запускается хуком build:before из nuxt.config.ts (и `node scripts/fetch-bg-model.mjs` руками).
// Уже скачанное и целое не качается повторно. Любой сбой — исключение, сборка падает.
import { createHash } from 'node:crypto'
import { existsSync, mkdirSync, readFileSync, readdirSync, renameSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')

// Ровно то, что библиотека грузит при { model: 'isnet_quint8' } и дефолтном device: 'cpu'
// (dist/index.mjs: initBase → `/models/${model}`, createOnnxSession без WebGPU →
// ort-wasm-simd-threaded.wasm + .mjs). jsep-вариант (23 МБ) нужен только для device: 'gpu'.
export const MODEL = 'isnet_quint8'
export const KEYS = [
  `/models/${MODEL}`,
  '/onnxruntime-web/ort-wasm-simd-threaded.wasm',
  '/onnxruntime-web/ort-wasm-simd-threaded.mjs',
]

export const libVersion = () =>
  JSON.parse(readFileSync(join(ROOT, 'node_modules/@imgly/background-removal/package.json'), 'utf8')).version

const sha256 = (buf) => createHash('sha256').update(buf).digest('hex')

function chunkOk(file, chunk) {
  if (!existsSync(file)) return false
  const buf = readFileSync(file)
  return buf.length === chunk.offsets[1] - chunk.offsets[0] && sha256(buf) === chunk.hash
}

async function download(url, chunk) {
  let lastErr
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const res = await fetch(url)
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      const buf = Buffer.from(await res.arrayBuffer())
      const size = chunk.offsets[1] - chunk.offsets[0]
      if (buf.length !== size) throw new Error(`size ${buf.length}, expected ${size}`)
      if (sha256(buf) !== chunk.hash) throw new Error('sha256 mismatch')
      return buf
    } catch (err) {
      lastErr = err
    }
  }
  throw new Error(`[bg-model] download failed: ${url} (${lastErr?.message || lastErr})`)
}

export async function fetchBgModel({ log = console.log } = {}) {
  // Облачная песочница Claude не видит staticimgly.com — там можно собрать без модели
  // (обрезка фона тогда не работает). На Vercel флаг игнорируется: деплой без модели не нужен.
  if (process.env.SKIP_BG_MODEL === '1' && !process.env.VERCEL) {
    log('[bg-model] SKIP_BG_MODEL=1: skipped, remove-background will not work in this build')
    return
  }
  const version = libVersion()
  const base = `https://staticimgly.com/@imgly/background-removal-data/${version}/dist/`
  const top = join(ROOT, 'public/bg-model')
  const out = join(top, version)
  const manifestFile = join(out, 'resources.json')

  // Старые версии после обновления библиотеки — долой, чтобы не уезжали в деплой.
  if (existsSync(top)) for (const d of readdirSync(top)) if (d !== version) rmSync(join(top, d), { recursive: true, force: true })

  if (existsSync(manifestFile)) {
    const have = JSON.parse(readFileSync(manifestFile, 'utf8'))
    const complete = KEYS.every((k) => have[k]?.chunks.every((c) => chunkOk(join(out, c.name), c)))
    if (complete) {
      log(`[bg-model] ${version}: already present, skip`)
      return
    }
  }

  const res = await fetch(base + 'resources.json')
  if (!res.ok) throw new Error(`[bg-model] resources.json: HTTP ${res.status}`)
  const all = await res.json()
  const filtered = {}
  for (const k of KEYS) {
    if (!all[k]) throw new Error(`[bg-model] resources.json has no ${k}`)
    filtered[k] = all[k]
  }

  mkdirSync(out, { recursive: true })
  const chunks = KEYS.flatMap((k) => filtered[k].chunks)
  let bytes = 0
  // По 4 параллельно: быстрее, чем по одному, и не душит CDN.
  const queue = [...chunks]
  await Promise.all(
    Array.from({ length: 4 }, async () => {
      for (let c; (c = queue.shift()); ) {
        const file = join(out, c.name)
        if (chunkOk(file, c)) continue
        const buf = await download(base + c.name, c)
        writeFileSync(file + '.tmp', buf)
        renameSync(file + '.tmp', file)
        bytes += buf.length
      }
    }),
  )
  for (const k of KEYS) {
    const total = filtered[k].chunks.reduce((s, c) => s + c.offsets[1] - c.offsets[0], 0)
    if (total !== filtered[k].size) throw new Error(`[bg-model] ${k}: chunks sum ${total} != size ${filtered[k].size}`)
  }
  // Манифест — последним: его наличие = полный комплект.
  writeFileSync(manifestFile, JSON.stringify(filtered))
  log(`[bg-model] ${version}: ${chunks.length} files ready, downloaded ${(bytes / 1e6).toFixed(1)} MB`)
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  fetchBgModel().catch((err) => {
    console.error(err.message || err)
    process.exit(1)
  })
}
