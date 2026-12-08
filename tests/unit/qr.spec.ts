import { describe, it, expect } from 'vitest'
import jsQR from 'jsqr'
import { buildPayload, emptyFields, qrMatrix, qrSvg, logoBox, colorCheck, normalizeUrl, QrTooLongError, type Ecc, type QrFields } from '../../utils/qr'

// Растеризуем матрицу в RGBA (как картинку с отступом) и читаем настоящим декодером:
// проверяем не «строку собрали», а «телефон прочитает ровно её».
function decode(payload: string, ecc: Ecc = 'M', opts: { margin?: number; logo?: boolean } = {}) {
  const m = qrMatrix(payload, ecc)
  const margin = opts.margin ?? 4
  const px = 4
  const n = m.length
  const side = (n + margin * 2) * px
  const rgba = new Uint8ClampedArray(side * side * 4).fill(255)
  const [lx, ly, ls] = logoBox(n, margin)
  for (let y = 0; y < n; y++)
    for (let x = 0; x < n; x++) {
      const mx = x + margin
      const my = y + margin
      // лого = белая площадка поверх модулей (худший случай: вся площадь потеряна)
      const underLogo = opts.logo && mx + 1 > lx && mx < lx + ls && my + 1 > ly && my < ly + ls
      if (!m[y][x] || underLogo) continue
      for (let dy = 0; dy < px; dy++)
        for (let dx = 0; dx < px; dx++) {
          const i = ((my * px + dy) * side + mx * px + dx) * 4
          rgba[i] = rgba[i + 1] = rgba[i + 2] = 0
        }
    }
  return jsQR(rgba, side, side)?.data ?? null
}

const f = (patch: (x: QrFields) => void) => {
  const x = emptyFields()
  patch(x)
  return x
}

describe('buildPayload', () => {
  it('url: adds https:// only when there is no scheme', () => {
    expect(normalizeUrl(' cutbg.org/qr ')).toBe('https://cutbg.org/qr')
    expect(normalizeUrl('http://a.b')).toBe('http://a.b')
    expect(normalizeUrl('tel:+123')).toBe('tel:+123')
    expect(buildPayload('url', emptyFields())).toBe('')
  })

  it('text: as typed, whitespace-only is empty', () => {
    expect(buildPayload('text', f((x) => (x.text = ' line 1\nline 2 ')))).toBe(' line 1\nline 2 ')
    expect(buildPayload('text', f((x) => (x.text = '   ')))).toBe('')
  })

  it('wifi: escapes special characters, omits password for open networks, flags hidden', () => {
    expect(buildPayload('wifi', f((x) => Object.assign(x.wifi, { ssid: 'Cafe;5G', password: 'a:b,c"d\\e' })))).toBe(
      'WIFI:T:WPA;S:Cafe\\;5G;P:a\\:b\\,c\\"d\\\\e;;',
    )
    expect(buildPayload('wifi', f((x) => Object.assign(x.wifi, { ssid: 'Guest', password: 'x', security: 'nopass', hidden: true })))).toBe(
      'WIFI:T:nopass;S:Guest;H:true;;',
    )
    expect(buildPayload('wifi', emptyFields())).toBe('')
  })

  it('vcard: valid 3.0, escaped values, empty fields left out', () => {
    const v = buildPayload('vcard', f((x) => Object.assign(x.vcard, { firstName: 'Ann', lastName: 'Lee', phone: '+1 (555) 010-20', company: 'A, B; C', website: 'ann.dev' })))
    expect(v.split('\r\n')).toEqual([
      'BEGIN:VCARD', 'VERSION:3.0', 'N:Lee;Ann;;;', 'FN:Ann Lee', 'ORG:A\\, B\\; C', 'TEL;TYPE=CELL:+155501020', 'URL:https://ann.dev', 'END:VCARD',
    ])
    expect(buildPayload('vcard', emptyFields())).toBe('')
  })

  it('email and sms: URI-encoded, empty parts left out', () => {
    expect(buildPayload('email', f((x) => Object.assign(x.email, { to: 'a@b.c', subject: 'Hi & bye', body: '' })))).toBe('mailto:a@b.c?subject=Hi%20%26%20bye')
    expect(buildPayload('email', f((x) => (x.email.to = 'a@b.c')))).toBe('mailto:a@b.c')
    expect(buildPayload('sms', f((x) => Object.assign(x.sms, { phone: '+66 81-234', message: 'สวัสดี?' })))).toBe(
      `sms:+6681234?body=${encodeURIComponent('สวัสดี?')}`,
    )
    expect(buildPayload('sms', f((x) => (x.sms.message = 'no number')))).toBe('')
  })
})

describe('encoding', () => {
  it('decodes back to exactly the payload, every type and level', () => {
    const samples = [
      'https://www.cutbg.org/qr-code-generator',
      'WIFI:T:WPA;S:Cafe\\;5G;P:pa\\:ss;;',
      buildPayload('vcard', f((x) => Object.assign(x.vcard, { firstName: 'Ann', phone: '+1555', address: 'Main st 1\nApt 2' }))),
      'ลบพื้นหลัง — 日本語 — привет', // не-ASCII идёт как UTF-8
    ]
    for (const p of samples) for (const ecc of ['L', 'M', 'Q', 'H'] as Ecc[]) expect(decode(p, ecc), `${ecc}: ${p}`).toBe(p)
  })

  it('still reads with the center covered by a logo at level H', () => {
    expect(decode('https://www.cutbg.org/qr-code-generator?from=print', 'H', { logo: true })).toBe('https://www.cutbg.org/qr-code-generator?from=print')
  })

  it('higher correction means a denser code', () => {
    const p = 'https://www.cutbg.org/qr-code-generator'
    expect(qrMatrix(p, 'H').length).toBeGreaterThan(qrMatrix(p, 'L').length)
  })

  it('too much data is a typed error, not a crash', () => {
    expect(() => qrMatrix('x'.repeat(4000), 'H')).toThrow(QrTooLongError)
  })
})

describe('qrSvg', () => {
  it('sizes the viewBox by modules plus margin and uses the chosen colors', () => {
    const m = qrMatrix('hi', 'M')
    const svg = qrSvg(m, { fg: '#112233', bg: '#ffeedd', margin: 2 })
    expect(svg).toContain(`viewBox="0 0 ${m.length + 4} ${m.length + 4}"`)
    expect(svg).toContain('fill="#112233"')
    expect(svg).toContain('fill="#ffeedd"')
    expect(svg).not.toContain('<image')
  })

  it('embeds the logo on a background plate', () => {
    const svg = qrSvg(qrMatrix('hi', 'H'), { fg: '#000000', bg: '#ffffff', margin: 4, logo: 'data:image/png;base64,AAA"' })
    expect(svg).toContain('<image href="data:image/png;base64,AAA&quot;"')
  })
})

describe('colorCheck', () => {
  it('flags light-on-dark and low contrast', () => {
    expect(colorCheck('#000000', '#ffffff')).toBe('ok')
    expect(colorCheck('#1e3a8a', '#ffffff')).toBe('ok')
    expect(colorCheck('#ffffff', '#000000')).toBe('inverted')
    expect(colorCheck('#999999', '#ffffff')).toBe('low')
  })
})
