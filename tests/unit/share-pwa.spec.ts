import { describe, it, expect } from 'vitest'
import { acceptsFile, guessType, isHeic, parseShareKey, pickLocale, shareKey, toolsForShared } from '../../utils/share'
import { installMode, isIosSafari } from '../../utils/pwa'

describe('share keys', () => {
  it('round-trips index and unicode name', () => {
    const k = shareKey(3, 'фото 1.HEIC')
    expect(parseShareKey('https://www.cutbg.org' + k)).toEqual({ i: 3, name: 'фото 1.HEIC' })
  })
  it('ignores foreign urls', () => {
    expect(parseShareKey('https://www.cutbg.org/share')).toBeNull()
  })
})

describe('guessType / acceptsFile', () => {
  it('fills missing MIME from the extension', () => {
    expect(guessType('a.heic', '')).toBe('image/heic')
    expect(guessType('a.PDF', 'application/octet-stream')).toBe('application/pdf')
    expect(guessType('a.png', 'image/png')).toBe('image/png')
  })
  it('matches like <input accept>', () => {
    expect(acceptsFile('image/*', { name: 'a.jpg', type: 'image/jpeg' })).toBe(true)
    expect(acceptsFile('image/*', { name: 'a.heic', type: '' })).toBe(true)
    expect(acceptsFile('image/*', { name: 'a.pdf', type: 'application/pdf' })).toBe(false)
    expect(acceptsFile('application/pdf', { name: 'a.pdf', type: '' })).toBe(true)
    expect(acceptsFile('.heic,.heif,image/heic', { name: 'IMG.HEIC', type: '' })).toBe(true)
    expect(acceptsFile('.heic,.heif,image/heic', { name: 'a.jpg', type: 'image/jpeg' })).toBe(false)
    expect(acceptsFile('image/jpeg,image/png', { name: 'a.webp', type: 'image/webp' })).toBe(false)
    expect(acceptsFile(undefined, { name: 'x', type: '' })).toBe(true)
  })
  it('detects HEIC by type or extension', () => {
    expect(isHeic({ name: 'x', type: 'image/heif' })).toBe(true)
    expect(isHeic({ name: 'x.heic', type: '' })).toBe(true)
    expect(isHeic({ name: 'x.jpg', type: 'image/jpeg' })).toBe(false)
  })
})

describe('toolsForShared', () => {
  it('offers image tools, HEIC converter only for HEIC', () => {
    const jpg = toolsForShared([{ name: 'a.jpg', type: 'image/jpeg' }])
    expect(jpg.images).toContain('remove-background')
    expect(jpg.images).not.toContain('heic-to-jpg')
    expect(jpg.pdfs).toEqual([])
    expect(toolsForShared([{ name: 'a.heic', type: '' }]).images).toContain('heic-to-jpg')
  })
  it('offers PDF tools for PDFs and both for a mix', () => {
    expect(toolsForShared([{ name: 'a.pdf', type: 'application/pdf' }])).toEqual({
      images: [],
      pdfs: ['merge-pdf', 'split-pdf', 'compress-pdf', 'pdf-to-jpg'],
    })
    const mix = toolsForShared([{ name: 'a.pdf', type: '' }, { name: 'b.png', type: 'image/png' }])
    expect(mix.images.length && mix.pdfs.length).toBeTruthy()
  })
})

describe('pickLocale', () => {
  const codes = ['en', 'es', 'id', 'vi', 'zh', 'pt']
  it('takes the first supported base language', () => {
    expect(pickLocale(['id-ID', 'en-US'], codes)).toBe('id')
    expect(pickLocale(['xx', 'zh-Hans-CN'], codes)).toBe('zh')
    expect(pickLocale(['pt-BR'], codes)).toBe('pt')
  })
  it('falls back to en', () => {
    expect(pickLocale(['xx'], codes)).toBe('en')
    expect(pickLocale([], codes)).toBe('en')
  })
})

describe('install button', () => {
  const iphone = 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1'
  it('recognises iOS Safari only', () => {
    expect(isIosSafari(iphone)).toBe(true)
    expect(isIosSafari(iphone.replace('Version/17.5', 'CriOS/126.0'))).toBe(false)
    expect(isIosSafari(iphone.replace('Safari/604.1', 'Instagram 300.0'))).toBe(false)
    const ipad = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Safari/605.1.15'
    expect(isIosSafari(ipad, 5)).toBe(true)
    expect(isIosSafari(ipad, 0)).toBe(false) // настоящий мак
    expect(isIosSafari('Mozilla/5.0 (Linux; Android 14) Chrome/126 Mobile Safari/537.36')).toBe(false)
  })
  it('hides when installed, dismissed or not installable', () => {
    const base = { standalone: false, dismissed: false, hasPrompt: false, iosSafari: false }
    expect(installMode(base)).toBeNull()
    expect(installMode({ ...base, hasPrompt: true })).toBe('prompt')
    expect(installMode({ ...base, iosSafari: true })).toBe('ios')
    expect(installMode({ ...base, hasPrompt: true, standalone: true })).toBeNull()
    expect(installMode({ ...base, iosSafari: true, dismissed: true })).toBeNull()
  })
})
