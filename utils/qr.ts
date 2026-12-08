import { encode } from 'uqr'

// Генератор QR (перенесён из QRafty, qrafty.cutbg.org). Код статичный: в картинке лежит само
// содержимое, а не короткая ссылка через чей-то сервер, — поэтому он не «истекает» и работает,
// пока жива сама ссылка/сеть. Всё считается в браузере.

export const QR_TYPES = ['url', 'text', 'wifi', 'vcard', 'email', 'sms'] as const
export type QrType = (typeof QR_TYPES)[number]
export type Ecc = 'L' | 'M' | 'Q' | 'H'

export interface QrFields {
  url: string
  text: string
  wifi: { ssid: string; password: string; security: 'WPA' | 'WEP' | 'nopass'; hidden: boolean }
  vcard: {
    firstName: string
    lastName: string
    phone: string
    email: string
    company: string
    title: string
    website: string
    address: string
  }
  email: { to: string; subject: string; body: string }
  sms: { phone: string; message: string }
}

export const emptyFields = (): QrFields => ({
  url: '',
  text: '',
  wifi: { ssid: '', password: '', security: 'WPA', hidden: false },
  vcard: { firstName: '', lastName: '', phone: '', email: '', company: '', title: '', website: '', address: '' },
  email: { to: '', subject: '', body: '' },
  sms: { phone: '', message: '' },
})

// WIFI: в SSID и пароле \ ; , : " — служебные, их экранируют обратным слэшем (формат ZXing,
// его же читают камеры iOS и Android). В QRafty не экранировалось: пароль с «;» ломал код.
const wifiEsc = (s: string) => s.replace(/([\\;,:"])/g, '\\$1')
// vCard 3.0 (RFC 2426): \ ; , и перевод строки в значениях экранируются.
const vcardEsc = (s: string) => s.trim().replace(/([\\;,])/g, '\\$1').replace(/\r?\n/g, '\\n')
// Телефон для sms:/TEL — без пробелов, скобок и дефисов, + в начале оставляем.
const phone = (s: string) => s.replace(/[^\d+*#]/g, '')

// «example.com» без схемы камера покажет как текст — дописываем https://.
export function normalizeUrl(raw: string): string {
  const s = raw.trim()
  if (!s) return ''
  if (/^[a-z][a-z0-9+.-]*:/i.test(s)) return s
  return `https://${s}`
}

/** Что именно попадёт в код. Пустая строка — кодировать нечего. */
export function buildPayload(type: QrType, f: QrFields): string {
  switch (type) {
    case 'url':
      return normalizeUrl(f.url)
    case 'text':
      return f.text.trim() ? f.text : ''
    case 'wifi': {
      const w = f.wifi
      if (!w.ssid) return ''
      const pass = w.security !== 'nopass' && w.password ? `P:${wifiEsc(w.password)};` : ''
      return `WIFI:T:${w.security};S:${wifiEsc(w.ssid)};${pass}${w.hidden ? 'H:true;' : ''};`
    }
    case 'vcard': {
      const v = f.vcard
      const fn = [v.firstName, v.lastName].map((s) => s.trim()).filter(Boolean).join(' ') || v.company.trim()
      if (!fn && !v.phone.trim() && !v.email.trim()) return ''
      const lines = ['BEGIN:VCARD', 'VERSION:3.0', `N:${vcardEsc(v.lastName)};${vcardEsc(v.firstName)};;;`, `FN:${vcardEsc(fn)}`]
      if (v.company.trim()) lines.push(`ORG:${vcardEsc(v.company)}`)
      if (v.title.trim()) lines.push(`TITLE:${vcardEsc(v.title)}`)
      if (phone(v.phone)) lines.push(`TEL;TYPE=CELL:${phone(v.phone)}`)
      if (v.email.trim()) lines.push(`EMAIL:${vcardEsc(v.email)}`)
      if (v.website.trim()) lines.push(`URL:${vcardEsc(normalizeUrl(v.website))}`)
      if (v.address.trim()) lines.push(`ADR:;;${vcardEsc(v.address)};;;;`)
      lines.push('END:VCARD')
      return lines.join('\r\n')
    }
    case 'email': {
      const e = f.email
      if (!e.to.trim()) return ''
      const q = [
        e.subject ? `subject=${encodeURIComponent(e.subject)}` : '',
        e.body ? `body=${encodeURIComponent(e.body)}` : '',
      ].filter(Boolean)
      return `mailto:${e.to.trim()}${q.length ? `?${q.join('&')}` : ''}`
    }
    case 'sms': {
      const s = f.sms
      if (!phone(s.phone)) return ''
      return `sms:${phone(s.phone)}${s.message ? `?body=${encodeURIComponent(s.message)}` : ''}`
    }
  }
}

export class QrTooLongError extends Error {}

/** Матрица модулей без рамки (true = тёмный). Слишком длинное содержимое — QrTooLongError. */
export function qrMatrix(payload: string, ecc: Ecc): boolean[][] {
  try {
    return encode(payload, { ecc, border: 0 }).data
  } catch {
    throw new QrTooLongError('Too much data for one QR code')
  }
}

export interface QrStyle {
  fg: string
  bg: string
  margin: number // в модулях; по стандарту «тихая зона» — 4
  logo?: string | null // data: URL
}

// Лого занимает 20% стороны кода (без отступа), как в QRafty: при коррекции H (30%) код
// читается с запасом. Подложка цвета фона со скруглением — чтобы края лого не сливались с модулями.
export const LOGO_SHARE = 0.2

/** Площадка под лого в модулях: [x, y, сторона]. */
export function logoBox(n: number, margin: number): [number, number, number] {
  const size = n * LOGO_SHARE
  const at = margin + (n - size) / 2
  return [at, at, size]
}

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

/** SVG в единицах модулей: один path из горизонтальных отрезков, без сглаживания. */
export function qrSvg(m: boolean[][], s: QrStyle): string {
  const n = m.length
  const total = n + s.margin * 2
  let d = ''
  for (let y = 0; y < n; y++) {
    let x = 0
    while (x < n) {
      if (!m[y][x]) {
        x++
        continue
      }
      let w = 1
      while (x + w < n && m[y][x + w]) w++
      d += `M${x + s.margin} ${y + s.margin}h${w}v1h-${w}z`
      x += w
    }
  }
  let logo = ''
  if (s.logo) {
    const [x, y, size] = logoBox(n, s.margin)
    const r = size * 0.15
    logo =
      `<rect x="${x}" y="${y}" width="${size}" height="${size}" rx="${r}" fill="${esc(s.bg)}"/>` +
      `<clipPath id="qr-logo"><rect x="${x}" y="${y}" width="${size}" height="${size}" rx="${r}"/></clipPath>` +
      `<image href="${esc(s.logo)}" x="${x}" y="${y}" width="${size}" height="${size}" preserveAspectRatio="xMidYMid slice" clip-path="url(#qr-logo)"/>`
  }
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${total} ${total}" shape-rendering="crispEdges">` +
    `<rect width="${total}" height="${total}" fill="${esc(s.bg)}"/>` +
    `<path d="${d}" fill="${esc(s.fg)}"/>${logo}</svg>`
  )
}

/** Рисует код на канвасе size×size (модули выравниваются по целым пикселям, где можно). */
export function drawQr(
  ctx: CanvasRenderingContext2D,
  m: boolean[][],
  s: QrStyle,
  size: number,
  logo?: CanvasImageSource & { width: number; height: number },
) {
  const n = m.length
  const unit = size / (n + s.margin * 2)
  ctx.fillStyle = s.bg
  ctx.fillRect(0, 0, size, size)
  ctx.fillStyle = s.fg
  for (let y = 0; y < n; y++)
    for (let x = 0; x < n; x++) {
      if (!m[y][x]) continue
      const x0 = Math.round((x + s.margin) * unit)
      const y0 = Math.round((y + s.margin) * unit)
      ctx.fillRect(x0, y0, Math.round((x + 1 + s.margin) * unit) - x0, Math.round((y + 1 + s.margin) * unit) - y0)
    }
  if (!logo) return
  const [bx, by, bs] = logoBox(n, s.margin).map((v) => v * unit)
  const r = bs * 0.15
  ctx.save()
  ctx.beginPath()
  ctx.roundRect(bx, by, bs, bs, r)
  ctx.fillStyle = s.bg
  ctx.fill()
  ctx.clip()
  // cover: центр картинки, квадратом
  const side = Math.min(logo.width, logo.height)
  ctx.drawImage(logo, (logo.width - side) / 2, (logo.height - side) / 2, side, side, bx, by, bs, bs)
  ctx.restore()
}

// Контраст по WCAG. Сканеры ищут тёмные модули на светлом фоне: светлый код на тёмном
// (инверсия) многие камеры не читают, а при контрасте ниже ~3:1 код теряется на печати.
function lum(hex: string): number {
  const v = hex.replace('#', '')
  const full = v.length === 3 ? v.replace(/./g, '$&$&') : v
  const c = [0, 2, 4].map((i) => parseInt(full.slice(i, i + 2), 16) / 255)
  const [r, g, b] = c.map((x) => (x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4))
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

/** 'ok' | 'inverted' (код светлее фона) | 'low' (контраст < 3:1). */
export function colorCheck(fg: string, bg: string): 'ok' | 'inverted' | 'low' {
  const a = lum(fg)
  const b = lum(bg)
  if (a > b) return 'inverted'
  return (b + 0.05) / (a + 0.05) < 3 ? 'low' : 'ok'
}
