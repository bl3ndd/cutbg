// Декод HEIC своими руками, потому что браузеры (кроме Safari) этот формат не читают
// вообще. Отдельная боль — айфоны с iOS 18+: они пишут HDR-контейнер с брендом 'tmap',
// на котором спотыкался старый libheif внутри heic2any — падал ещё на парсинге.
// Здесь актуальный libheif (wasm, инлайном в чанке ~1.5 МБ) и он такие файлы читает.
import { fitArea, I18nError } from './image'

type HeifImage = {
  get_width(): number
  get_height(): number
  display(data: ImageData, cb: (out: ImageData | null) => void): void
  free(): void
}
type HeifDecoder = { decoder: unknown; decode(buf: Uint8Array): HeifImage[] }
type Libheif = { HeifDecoder: new () => HeifDecoder; heif_context_free(ctx: unknown): void }

// Модуль тяжёлый и инициализация не бесплатная — держим один экземпляр на вкладку,
// иначе батч из двадцати фоток поднимет wasm двадцать раз.
let libheif: Promise<Libheif> | null = null
function load(): Promise<Libheif> {
  // @ts-expect-error — у пакета нет типов для wasm-сабпаса
  return (libheif ??= import('libheif-js/libheif-wasm/libheif-bundle.mjs').then((m) => m.default()))
}

// Один декодер на вкладку, файлы — строго по очереди: decode() освобождает
// контекст предыдущего файла, а display() асинхронный — параллельный вызов
// выдернул бы память из-под ещё не дорисованной картинки.
let decoder: HeifDecoder | null = null
let queue: Promise<unknown> = Promise.resolve()

export function isHeic(file: File): boolean {
  return /^image\/hei[cf]$/.test(file.type) || /\.(heic|heif)$/i.test(file.name)
}

/**
 * Развёрнутые пиксели → canvas. Если кадр больше лимита canvas (iOS — 16.7 МП),
 * гоним полосами через промежуточный canvas и сразу уменьшаем: canvas исходного
 * размера на айфоне вышел бы пустым.
 */
function pixelsToCanvas(data: ImageData): HTMLCanvasElement {
  const { width: w, height: h } = data
  const fit = fitArea(w, h)
  const out = document.createElement('canvas')
  out.width = fit.w
  out.height = fit.h
  const ctx = out.getContext('2d')!
  if (!fit.scaled) {
    ctx.putImageData(data, 0, 0)
    return out
  }
  ctx.imageSmoothingQuality = 'high'
  const s = fit.w / w
  const stripH = Math.max(1, Math.floor(4_000_000 / w))
  const strip = document.createElement('canvas')
  strip.width = w
  strip.height = stripH
  const sctx = strip.getContext('2d')!
  for (let y = 0; y < h; y += stripH) {
    const rows = Math.min(stripH, h - y)
    const part = new ImageData(new Uint8ClampedArray(data.data.buffer, data.data.byteOffset + y * w * 4, rows * w * 4), w, rows)
    sctx.putImageData(part, 0, 0)
    // целочисленные границы полос в итоге — иначе между ними светятся щели
    const dy0 = Math.round(y * s)
    const dy1 = Math.round((y + rows) * s)
    if (dy1 > dy0) ctx.drawImage(strip, 0, 0, w, rows, 0, dy0, fit.w, dy1 - dy0)
  }
  strip.width = 0
  strip.height = 0
  return out
}

async function decodeOne(file: File): Promise<HTMLCanvasElement> {
  const lib = await load()
  const buf = new Uint8Array(await file.arrayBuffer())
  decoder ??= new lib.HeifDecoder()
  const images = decoder.decode(buf)
  try {
    if (!images.length) throw new I18nError('There is no image inside this HEIC file.', 'ui.img.err.heicEmpty')
    const img = images[0]
    const data = new ImageData(img.get_width(), img.get_height())
    await new Promise<void>((resolve, reject) => {
      img.display(data, (out) => (out ? resolve() : reject(new I18nError('Could not decode this HEIC file.', 'ui.img.err.heicDecode'))))
    })
    return pixelsToCanvas(data)
  } finally {
    // Хэндлы картинок и контекст файла живут в куче wasm — GC их не видит,
    // без явного free каждый файл батча оставлял там десятки мегабайт.
    for (const im of images) im.free()
    if (decoder.decoder) {
      lib.heif_context_free(decoder.decoder)
      decoder.decoder = null
    }
  }
}

/** Раскодировать HEIC в обычный blob. Тяжёлый чанк тянется только когда файл правда HEIC. */
export function decodeHeic(
  file: File,
  toType: 'image/jpeg' | 'image/png' = 'image/jpeg',
  quality = 0.92,
): Promise<Blob> {
  const run = queue.then(async () => {
    const canvas = await decodeOne(file)
    const blob = await new Promise<Blob | null>((r) => canvas.toBlob(r, toType, quality))
    canvas.width = 0
    canvas.height = 0
    if (!blob) throw new I18nError('Could not decode this HEIC file.', 'ui.img.err.heicDecode')
    return blob
  })
  queue = run.catch(() => {})
  return run
}

/**
 * Файл, который точно поймут createImageBitmap и <img>: HEIC перекодируется в JPEG,
 * всё остальное отдаётся как есть. Safari HEIC читает нативно — там не трогаем,
 * чтобы не терять качество на лишнем перекодировании.
 */
export async function toCanvasReadable(file: File): Promise<File> {
  if (!isHeic(file)) return file
  try {
    ;(await createImageBitmap(file)).close()
    return file
  } catch {
    const blob = await decodeHeic(file)
    return new File([blob], file.name.replace(/\.[^.]+$/, '.jpg'), { type: 'image/jpeg' })
  }
}
