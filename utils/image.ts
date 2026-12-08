// Чистые хелперы для картиночных тулов — вынесены отдельно, чтобы юнит-тестить.

export function fmtSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`
  return `${(bytes / 1024 / 1024).toFixed(2)} MB`
}

/** Вписать w×h в бокс boxW×boxH с сохранением пропорций (может увеличивать — нужно для favicon). */
export function containDims(w: number, h: number, boxW: number, boxH: number) {
  if (w <= 0 || h <= 0) return { w: 0, h: 0 }
  const s = Math.min(boxW / w, boxH / h)
  return { w: Math.max(1, Math.round(w * s)), h: Math.max(1, Math.round(h * s)) }
}

/** Высота при заданной новой ширине с сохранением пропорций. */
export function ratioHeight(natW: number, natH: number, newW: number): number {
  if (natW <= 0) return newW
  return Math.max(1, Math.round((newW / natW) * natH))
}

/** Ширина при заданной новой высоте с сохранением пропорций. */
export function ratioWidth(natW: number, natH: number, newH: number): number {
  if (natH <= 0) return newH
  return Math.max(1, Math.round((newH / natH) * natW))
}

/** Процент экономии размера (0..100), не отрицательный. */
export function savedPercent(orig: number, next: number): number {
  if (!orig) return 0
  return Math.max(0, Math.round((1 - next / orig) * 100))
}

/**
 * Предел площади canvas в iOS Safari (16.7 МП). Больше — canvas молча становится
 * пустым, а toBlob отдаёт null. Десктопы тянут больше, но держим один общий предел,
 * чтобы результат не зависел от устройства.
 */
export const MAX_CANVAS_AREA = 16_777_216

/** Ужать w×h под площадь maxArea с сохранением пропорций (только уменьшение). */
export function fitArea(w: number, h: number, maxArea = MAX_CANVAS_AREA) {
  if (w <= 0 || h <= 0 || w * h <= maxArea) return { w, h, scaled: false }
  const s = Math.sqrt(maxArea / (w * h))
  // floor, а не round: округление вверх может снова вылезти за предел
  return { w: Math.max(1, Math.floor(w * s)), h: Math.max(1, Math.floor(h * s)), scaled: true }
}

const EXT_BY_MIME: Record<string, string> = {
  'image/jpeg': 'jpg',
  'image/png': 'png',
  'image/webp': 'webp',
  'image/avif': 'avif',
  'image/gif': 'gif',
}

/** Расширение по реальному типу blob. Неизвестное → png: именно в него canvas откатывается. */
export function extForMime(mime: string): string {
  return EXT_BY_MIME[mime] || 'png'
}

export function baseName(name: string): string {
  return name.replace(/\.[^.]+$/, '') || 'image'
}

/** Имя для скачивания: «photo.heic» + «-rotated» + image/jpeg → «photo-rotated.jpg». */
export function outFileName(name: string, suffix: string, mime: string): string {
  return `${baseName(name || 'image')}${suffix}.${extForMime(mime)}`
}

/**
 * Во что кодировать результат тула, который формат не меняет намеренно.
 * webp оставляем webp, только если браузер его кодирует (Safari — нет);
 * всё, что может нести прозрачность, — в PNG; остальное — JPEG.
 */
export function pickOutputType(inputType: string, opts: { webp: boolean; alpha: boolean }): string {
  if (inputType === 'image/webp' && opts.webp) return 'image/webp'
  if (/^image\/(png|gif|svg\+xml|x-icon|vnd\.microsoft\.icon)$/.test(inputType)) return 'image/png'
  if (opts.alpha) return 'image/png'
  return 'image/jpeg'
}

/**
 * Уникальное имя внутри zip: a.jpg, a (2).jpg… Сравнение без регистра — на Windows
 * и macOS A.jpg и a.jpg после распаковки затрут друг друга.
 */
export function uniqueName(name: string, used: Set<string>): string {
  const m = name.match(/^(.*?)(\.[^.]*)?$/)!
  const stem = m[1]
  const ext = m[2] || ''
  let out = name
  for (let i = 2; used.has(out.toLowerCase()); i++) out = `${stem} (${i})${ext}`
  used.add(out.toLowerCase())
  return out
}

/**
 * Рамка с соотношением ratio (w/h), растущая от якоря (x, y) до ширины wantW.
 * Режем сразу по обеим осям: иначе упор в край картинки ломал пропорцию (1:1 → 3200×3000).
 */
export function ratioBox(x: number, y: number, wantW: number, ratio: number, imgW: number, imgH: number, minW = 1) {
  const maxW = Math.max(0, Math.min(imgW - x, (imgH - y) * ratio))
  const w = Math.min(maxW, Math.max(minW, wantW))
  return { w, h: w / ratio }
}

/** Наибольшая рамка с соотношением ratio не шире wantW, сдвинутая так, чтобы целиком влезть в картинку. */
export function fitRatioRect(x: number, y: number, wantW: number, ratio: number, imgW: number, imgH: number) {
  const w = Math.max(1, Math.min(wantW, imgW, imgH * ratio))
  const h = w / ratio
  return { x: Math.max(0, Math.min(x, imgW - w)), y: Math.max(0, Math.min(y, imgH - h)), w, h }
}

/** Функция перевода (t из useI18n). Утилиты сами useI18n звать не могут — получают её параметром. */
export type TFn = (key: string, params?: Record<string, unknown>) => string

/**
 * Ошибка с ключом перевода. message — английский (для логов и как запасной текст),
 * а страница показывает t(key, params) через errText.
 */
export class I18nError extends Error {
  key: string
  params?: Record<string, unknown>
  constructor(message: string, key: string, params?: Record<string, unknown>) {
    super(message)
    this.key = key
    this.params = params
  }
}

/** Текст ошибки для UI: локализованный, если ошибка наша; иначе её message; иначе fallback-ключ. */
export function errText(e: unknown, t: TFn, fallbackKey: string): string {
  if (e instanceof I18nError) return t(e.key, e.params)
  return (e as Error)?.message || t(fallbackKey)
}
