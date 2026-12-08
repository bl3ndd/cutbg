// Сжатие «в размер»: browser-image-compression сдаётся после maxIteration=10 и на
// крупных фото промахивается в разы (4000×3000 → 404 КБ при цели 20 КБ). Здесь
// честный цикл: бинпоиск качества, а если даже минимальное качество не влезает —
// уменьшаем размеры и повторяем, пока blob.size <= цели.
import { fitArea } from './image'
import { canEncode, encodeCanvas, hasAlpha, releaseCanvas } from './image-canvas'

// Выше 0.92 размер растёт резко, а глазу разницы нет; ниже 0.4 JPEG уже разваливается
// на блоки — честнее уменьшить картинку, чем отдать кашу.
const MAX_Q = 0.92
const MIN_Q = 0.4
const SEARCH_STEPS = 7

export type SizeResult = { blob: Blob; fits: boolean; w: number; h: number }

/** Формат для сжатия в размер: webp остаётся webp (если браузер умеет), прозрачное — PNG, остальное — JPEG. */
export function sizeOutputType(inputType: string, src: ImageBitmap): 'image/jpeg' | 'image/webp' | 'image/png' {
  if (inputType === 'image/webp' && canEncode('image/webp')) return 'image/webp'
  if (inputType !== 'image/jpeg' && hasAlpha(src)) return 'image/png'
  return 'image/jpeg'
}

export async function compressToSize(
  src: ImageBitmap,
  targetBytes: number,
  opts: { type: 'image/jpeg' | 'image/webp' | 'image/png'; maxSide?: number; isStale?: () => boolean },
): Promise<SizeResult | null> {
  let w = src.width
  let h = src.height
  if (opts.maxSide && Math.max(w, h) > opts.maxSide) {
    const s = opts.maxSide / Math.max(w, h)
    w = Math.max(1, Math.round(w * s))
    h = Math.max(1, Math.round(h * s))
  }
  ;({ w, h } = fitArea(w, h))
  const lossy = opts.type !== 'image/png'
  let best: SizeResult | null = null

  for (let round = 0; round < 12; round++) {
    const c = document.createElement('canvas')
    c.width = w
    c.height = h
    const ctx = c.getContext('2d')!
    ctx.imageSmoothingQuality = 'high'
    ctx.drawImage(src, 0, 0, w, h)
    const enc = async (q: number) => {
      const blob = await encodeCanvas(c, opts.type, q)
      if (!best || blob.size < best.blob.size) best = { blob, fits: blob.size <= targetBytes, w, h }
      return blob
    }
    try {
      let smallest: Blob
      if (lossy) {
        const top = await enc(MAX_Q)
        if (opts.isStale?.()) return null
        if (top.size <= targetBytes) return { blob: top, fits: true, w, h }
        smallest = await enc(MIN_Q)
        if (smallest.size <= targetBytes) {
          // Бинпоиск: самое высокое качество, которое ещё влезает
          let lo = MIN_Q
          let hi = MAX_Q
          let fit = smallest
          for (let i = 0; i < SEARCH_STEPS; i++) {
            if (opts.isStale?.()) return null
            const mid = (lo + hi) / 2
            const b = await enc(mid)
            if (b.size <= targetBytes) {
              fit = b
              lo = mid
            } else hi = mid
          }
          return { blob: fit, fits: true, w, h }
        }
      } else {
        smallest = await enc(1)
        if (smallest.size <= targetBytes) return { blob: smallest, fits: true, w, h }
      }
      if (opts.isStale?.()) return null
      // Размер файла ~ площади: уменьшаем стороны в sqrt(цель/факт) с запасом
      const k = Math.min(0.9, Math.max(0.25, Math.sqrt(targetBytes / smallest.size) * 0.92))
      const nw = Math.round(w * k)
      const nh = Math.round(h * k)
      if (nw < 8 || nh < 8) break
      w = nw
      h = nh
    } finally {
      releaseCanvas(c)
    }
  }
  return best
}
