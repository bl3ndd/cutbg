// Что считать «метаданными» в выдаче exifr (mergeOutput: false). Чистый модуль — юнит-тестим.
// exifr.parse(blob, true) смешивает всё подряд, включая служебные поля формата
// (JFIF-версия, ширина/глубина из PNG IHDR) — они есть в любом файле, и счётчик
// «Verified: 0 tags» не загорался никогда.

/** Сегменты, где живёт настоящая информация о съёмке/авторе. */
const META_SEGMENTS = ['ifd0', 'ifd1', 'exif', 'gps', 'interop', 'iptc', 'xmp']

/** Из ICC берём только то, что выдаёт устройство/автора. Сам профиль цвета — не персональные данные. */
const ICC_IDENTIFYING = new Set(['DeviceManufacturer', 'DeviceModel', 'ProfileCreator'])

/** PNG: exifr сваливает в ihdr и структуру картинки, и текстовые чанки (tEXt/iTXt). Структуру отбрасываем. */
const IHDR_STRUCT = new Set(['ImageWidth', 'ImageHeight', 'BitDepth', 'ColorType', 'Compression', 'Filter', 'Interlace'])

/** latitude/longitude exifr вычисляет сам из GPS-тегов — в счётчик не идут, чтобы не считать GPS трижды. */
const DERIVED = new Set(['latitude', 'longitude'])

type Segs = Record<string, unknown> | null | undefined

/** Плоский словарь реальных тегов (для отчёта) — без служебных полей формата. */
export function metaTags(segs: Segs): Record<string, unknown> {
  const out: Record<string, unknown> = {}
  if (!segs || typeof segs !== 'object') return out
  for (const [seg, block] of Object.entries(segs)) {
    if (block == null) continue
    if (typeof block !== 'object') {
      // xmp без парсера приходит строкой — это всё равно метаданные
      if (META_SEGMENTS.includes(seg)) out[seg] = block
      continue
    }
    for (const [k, v] of Object.entries(block as Record<string, unknown>)) {
      if (v == null) continue
      if (META_SEGMENTS.includes(seg)) out[k] = v
      else if (seg === 'icc' && ICC_IDENTIFYING.has(k)) out[k] = v
      else if (seg === 'ihdr' && !IHDR_STRUCT.has(k)) out[k] = v
    }
  }
  return out
}

/** Сколько реальных тегов в файле. */
export function metaTagCount(segs: Segs): number {
  return Object.keys(metaTags(segs)).filter((k) => !DERIVED.has(k)).length
}

/**
 * Есть ли в файле метаданные, которые выдают человека: EXIF (в т.ч. GPS), XMP, IPTC, комментарии.
 * Смотрим структуру файла, не декодируя картинку: JPEG — сегменты APP1/APP13/COM до начала скана,
 * PNG — чанки eXIf/tEXt/iTXt/zTXt, WebP — чанки EXIF/XMP. Нужно там, где файл отдаётся без
 * перекодирования (уже влезает в лимит): иначе GPS уехал бы вместе с ним.
 */
export function hasEmbeddedMetadata(b: Uint8Array): boolean {
  const u16 = (i: number) => (b[i] << 8) | b[i + 1]
  const u32be = (i: number) => ((b[i] << 24) >>> 0) + (b[i + 1] << 16) + (b[i + 2] << 8) + b[i + 3]
  const u32le = (i: number) => b[i] + (b[i + 1] << 8) + (b[i + 2] << 16) + ((b[i + 3] << 24) >>> 0)
  const tag = (i: number) => String.fromCharCode(b[i], b[i + 1], b[i + 2], b[i + 3])
  if (b.length >= 4 && b[0] === 0xff && b[1] === 0xd8) {
    let i = 2
    while (i + 4 <= b.length && b[i] === 0xff) {
      const m = b[i + 1]
      if (m === 0xd9 || m === 0xda) return false // конец / начало данных скана — дальше метаданных нет
      if (m === 0xe1 || m === 0xed || m === 0xfe) return true // APP1 (EXIF, XMP), APP13 (IPTC), COM
      if (m === 0x01 || (m >= 0xd0 && m <= 0xd7)) { i += 2; continue }
      i += 2 + u16(i + 2)
    }
    return false
  }
  if (b.length >= 8 && b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4e && b[3] === 0x47) {
    let i = 8
    while (i + 8 <= b.length) {
      const len = u32be(i), type = tag(i + 4)
      if (type === 'eXIf' || type === 'tEXt' || type === 'iTXt' || type === 'zTXt') return true
      if (type === 'IEND') return false
      i += 12 + len
    }
    return false
  }
  if (b.length >= 12 && tag(0) === 'RIFF' && tag(8) === 'WEBP') {
    let i = 12
    while (i + 8 <= b.length) {
      const type = tag(i), len = u32le(i + 4)
      if (type === 'EXIF' || type === 'XMP ') return true
      i += 8 + len + (len & 1)
    }
    return false
  }
  return false
}

/** Опции exifr: всё, где бывают метаданные, по сегментам. */
export const EXIFR_ALL = {
  tiff: true,
  ifd1: true,
  exif: true,
  gps: true,
  interop: true,
  iptc: true,
  xmp: true,
  icc: true,
  ihdr: true,
  jfif: false,
  mergeOutput: false,
} as const
