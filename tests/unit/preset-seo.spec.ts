import { readdirSync, readFileSync } from 'node:fs'
import { describe, it, expect } from 'vitest'
import { compressPresets, resizePresets } from '../../utils/presets'
import { presetText } from '../../utils/preset-text'

// Сниппеты пресет-страниц по всем локалям: title не длиннее 60 символов вместе с
// « | cutbg» (titleTemplate в app.vue), description ≤ 155, у каждого пресета свой.
const dir = new URL('../../i18n/locales/', import.meta.url)
const locales = readdirSync(dir).filter((f) => f.endsWith('.json')).map((f) => f.replace('.json', ''))

function makeT(msgs: Record<string, unknown>) {
  const get = (key: string) => key.split('.').reduce<unknown>((o, k) => (o && typeof o === 'object' ? (o as Record<string, unknown>)[k] : undefined), msgs)
  const te = (key: string) => typeof get(key) === 'string'
  const t = (key: string, params: Record<string, unknown> = {}) => {
    const v = get(key)
    if (typeof v !== 'string') throw new Error(`missing ${key}`)
    return v.replace(/\{(\w+)\}/g, (_, k) => String(params[k] ?? `{${k}}`))
  }
  return { t, te }
}

const rendered = (title: string) => (title.includes('cutbg') ? title : `${title} | cutbg`)

describe.each(locales)('preset snippets: %s', (loc) => {
  const msgs = JSON.parse(readFileSync(new URL(`${loc}.json`, dir), 'utf8'))
  const { t, te } = makeT(msgs)
  const pt = presetText(t, te)

  it('every preset has a note and every compress preset a use-case', () => {
    for (const p of compressPresets) {
      expect(te(`presetNotes.${p.slug}`), p.slug).toBe(true)
      expect(te(`presetUse.${p.slug}`), p.slug).toBe(true)
    }
    for (const p of resizePresets) expect(te(`presetNotes.${p.slug}`), p.slug).toBe(true)
  })

  it('compress titles ≤ 60, descriptions ≤ 155 and unique', () => {
    const descs = new Set<string>()
    for (const p of compressPresets) {
      const m = pt.compressMeta(p)
      expect(rendered(m.title).length, m.title).toBeLessThanOrEqual(60)
      expect(m.desc.length, m.desc).toBeLessThanOrEqual(155)
      expect(m.desc).not.toMatch(/\{\w+\}/)
      descs.add(m.desc)
    }
    expect(descs.size).toBe(compressPresets.length)
  })

  it('resize descriptions ≤ 155; photo-size titles ≤ 60 and show the physical size', () => {
    for (const p of resizePresets) {
      const m = pt.resizeMeta(p)
      expect(m.desc.length, m.desc).toBeLessThanOrEqual(155)
      expect(m.desc).not.toMatch(/\{\w+\}/)
      if (p.phys) {
        expect(rendered(m.title).length, m.title).toBeLessThanOrEqual(60)
        expect(m.title).toContain(`${p.phys.w}x${p.phys.h}`)
        expect(m.title).toContain(`${p.w} × ${p.h}`)
      }
    }
  })
})

describe('locale unit labels', () => {
  const label = (loc: string, slug: string) => {
    const { t, te } = makeT(JSON.parse(readFileSync(new URL(`${loc}.json`, dir), 'utf8')))
    return presetText(t, te).compressLabel(compressPresets.find((p) => p.slug === slug)!)
  }
  it('fr uses Ko/Mo, ru КБ/МБ, en KB/MB', () => {
    expect(label('fr', '100kb')).toBe('100 Ko')
    expect(label('fr', '2mb')).toBe('2 Mo')
    expect(label('ru', '100kb')).toBe('100 КБ')
    expect(label('en', '100kb')).toBe('100 KB')
    expect(label('en', '5mb')).toBe('5 MB')
  })
})
