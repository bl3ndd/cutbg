// Общие браузерные хелперы для canvas-тулов: декод (с SVG-фоллбэком и защитой от
// лимита canvas на iOS), выбор формата результата и кодирование с проверкой
// реального типа blob. Раньше каждая страница делала это по-своему — и по-разному ошибалась.
import { MAX_CANVAS_AREA, fitArea, pickOutputType, extForMime, I18nError, type TFn } from './image'

export type Decoded = {
  bitmap: ImageBitmap
  width: number
  height: number
  /** Размер исходника до ужатия под лимит canvas. */
  origW: number
  origH: number
  scaled: boolean
}

function isSvg(file: Blob): boolean {
  return file.type === 'image/svg+xml' || /\.svg$/i.test((file as File).name || '')
}

/**
 * SVG: createImageBitmap в Chrome/Firefox на нём падает, а у Safari выходит растр
 * в «родном» (часто крошечном) размере. Рисуем через <img> сразу в нужном размере —
 * вектору всё равно, а иконка 24px не превращается в мыло на 512px.
 */
async function svgToBitmap(file: Blob, size: number): Promise<ImageBitmap> {
  const url = URL.createObjectURL(file)
  try {
    const img = new Image()
    await new Promise<void>((res, rej) => {
      img.onload = () => res()
      img.onerror = () => rej(new I18nError('Could not read this SVG file.', 'ui.img.err.svg'))
      img.src = url
    })
    let w = img.naturalWidth
    let h = img.naturalHeight
    if (!w || !h) {
      // SVG без width/height (только viewBox) — Firefox отдаёт 0×0
      w = size
      h = size
    } else {
      const s = size / Math.max(w, h)
      w = Math.max(1, Math.round(w * s))
      h = Math.max(1, Math.round(h * s))
    }
    const c = document.createElement('canvas')
    c.width = w
    c.height = h
    c.getContext('2d')!.drawImage(img, 0, 0, w, h)
    const bmp = await createImageBitmap(c)
    releaseCanvas(c)
    return bmp
  } finally {
    URL.revokeObjectURL(url)
  }
}

/**
 * Раскодировать картинку в ImageBitmap. Если она больше maxArea — сразу ужимаем:
 * всё, что дальше рисуется на canvas такого размера, на iOS вышло бы пустым.
 * maxArea: Infinity — для тулов, которые сами решают итоговый размер (resize).
 */
export async function decodeImage(
  file: Blob,
  opts: { maxArea?: number; svgSize?: number } = {},
): Promise<Decoded> {
  const maxArea = opts.maxArea ?? MAX_CANVAS_AREA
  let bmp: ImageBitmap
  try {
    bmp = isSvg(file) ? await svgToBitmap(file, opts.svgSize ?? 2048) : await createImageBitmap(file)
  } catch (e) {
    if (isSvg(file)) throw e
    throw new I18nError('Could not read this image — the file may be damaged or in an unsupported format.', 'ui.img.err.decode')
  }
  const origW = bmp.width
  const origH = bmp.height
  const fit = fitArea(origW, origH, maxArea)
  if (fit.scaled) {
    const c = document.createElement('canvas')
    c.width = fit.w
    c.height = fit.h
    const ctx = c.getContext('2d')!
    ctx.imageSmoothingQuality = 'high'
    ctx.drawImage(bmp, 0, 0, fit.w, fit.h)
    bmp.close()
    bmp = await createImageBitmap(c)
    releaseCanvas(c)
  }
  return { bitmap: bmp, width: bmp.width, height: bmp.height, origW, origH, scaled: fit.scaled }
}

/** Человеческое пояснение, почему результат меньше оригинала. С t — локализованное. */
export function scaledNote(d: Pick<Decoded, 'scaled' | 'origW' | 'origH' | 'width' | 'height'> | null, t?: TFn): string {
  if (!d?.scaled) return ''
  if (t) return t('ui.img.err.scaled', { ow: d.origW, oh: d.origH, w: d.width, h: d.height })
  return `Large image: downscaled from ${d.origW}×${d.origH} to ${d.width}×${d.height} px — browsers (iPhone Safari first) can't draw anything over 16.7 megapixels.`
}

/** Освободить память canvas сразу, не дожидаясь GC — на iOS общий лимит памяти canvas маленький. */
export function releaseCanvas(c: HTMLCanvasElement) {
  c.width = 0
  c.height = 0
}

const encodable = new Map<string, boolean>()
/**
 * Умеет ли браузер кодировать type через canvas. toBlob на неподдерживаемом типе
 * молча отдаёт PNG (AVIF — почти везде, WebP — в Safari), поэтому проверяем по факту.
 */
export function canEncode(type: string): boolean {
  if (type === 'image/png') return true
  let ok = encodable.get(type)
  if (ok === undefined) {
    try {
      const c = document.createElement('canvas')
      c.width = 1
      c.height = 1
      ok = c.toDataURL(type).startsWith(`data:${type}`)
    } catch {
      ok = false
    }
    encodable.set(type, ok)
  }
  return ok
}

/**
 * Есть ли в картинке прозрачность. Смотрим уменьшенную копию: сглаживание
 * усредняет альфу, так что прозрачная область любого заметного размера видна,
 * а полное сканирование 16 МП — это 64 МБ getImageData.
 */
export function hasAlpha(src: CanvasImageSource & { width: number; height: number }): boolean {
  const s = Math.min(1, 512 / Math.max(src.width, src.height))
  const w = Math.max(1, Math.round(src.width * s))
  const h = Math.max(1, Math.round(src.height * s))
  const c = document.createElement('canvas')
  c.width = w
  c.height = h
  const ctx = c.getContext('2d', { willReadFrequently: true })!
  ctx.drawImage(src, 0, 0, w, h)
  const d = ctx.getImageData(0, 0, w, h).data
  releaseCanvas(c)
  for (let i = 3; i < d.length; i += 4) if (d[i] < 255) return true
  return false
}

/** Формат результата для тула, который не конвертирует намеренно (см. pickOutputType). */
export function outputTypeFor(inputType: string, src: CanvasImageSource & { width: number; height: number }): string {
  const webp = canEncode('image/webp')
  // альфу проверяем лениво: JPEG её не несёт, а png/webp и так останутся с прозрачностью
  const first = pickOutputType(inputType, { webp, alpha: false })
  if (first !== 'image/jpeg' || inputType === 'image/jpeg') return first
  return pickOutputType(inputType, { webp, alpha: hasAlpha(src) })
}

/** Подложить белый фон под уже нарисованное — JPEG прозрачность не держит, без этого она станет чёрной. */
export function flattenWhite(c: HTMLCanvasElement, color = '#ffffff') {
  const ctx = c.getContext('2d')!
  ctx.save()
  ctx.setTransform(1, 0, 0, 1, 0, 0)
  ctx.globalAlpha = 1
  ctx.globalCompositeOperation = 'destination-over'
  ctx.fillStyle = color
  ctx.fillRect(0, 0, c.width, c.height)
  ctx.restore()
}

/**
 * Закодировать canvas. Для JPEG сначала подкладываем белый. Тип результата может
 * отличаться от запрошенного (откат на PNG) — имя файла строить по blob.type.
 */
export async function encodeCanvas(c: HTMLCanvasElement, type: string, quality = 0.92): Promise<Blob> {
  if (type === 'image/jpeg') flattenWhite(c)
  const blob = await new Promise<Blob | null>((r) => c.toBlob(r, type, quality))
  // null — почти всегда превышение лимита canvas/памяти
  if (!blob) throw new I18nError('Could not encode the image — it may be too large for this browser.', 'ui.img.err.encode')
  return blob
}

/** Как encodeCanvas, но тип обязан совпасть: для конвертеров «в AVIF», где PNG под видом .avif — обман. */
export async function encodeCanvasStrict(c: HTMLCanvasElement, type: string, quality = 0.92): Promise<Blob> {
  const blob = await encodeCanvas(c, type, quality)
  if (blob.type !== type) throw unsupportedEncodeError(type)
  return blob
}

export function unsupportedEncodeMsg(type: string, t?: TFn): string {
  if (t) return t('ui.img.err.unsupportedEncode', { fmt: extForMime(type).toUpperCase() })
  return `Your browser can't encode ${extForMime(type).toUpperCase()} images. Try another format, or a different browser (Chrome, Firefox).`
}

export function unsupportedEncodeError(type: string): I18nError {
  return new I18nError(unsupportedEncodeMsg(type), 'ui.img.err.unsupportedEncode', { fmt: extForMime(type).toUpperCase() })
}
