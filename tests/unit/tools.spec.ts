import { describe, it, expect } from 'vitest'
import { tools, getTool, categories } from '../../utils/tools'
import { ICONS } from '../../utils/icons'

describe('tools registry', () => {
  it('has the full set of tools', () => {
    expect(tools.length).toBe(28)
  })

  it('every tool has valid fields', () => {
    for (const t of tools) {
      expect(t.slug).toMatch(/^[a-z0-9-]+$/)
      expect(t.title.length).toBeGreaterThan(0)
      expect(t.keyword.length).toBeGreaterThan(0)
      expect(t.description.length).toBeGreaterThan(0)
      expect(t.keywords.length, `${t.slug} keywords`).toBeGreaterThan(2)
      expect(['live', 'soon']).toContain(t.status)
      // у каждого тула должна быть SVG-иконка под его slug
      expect(ICONS[t.slug]?.length ?? 0).toBeGreaterThan(0)
    }
  })

  it('slugs are unique', () => {
    const slugs = tools.map((t) => t.slug)
    expect(new Set(slugs).size).toBe(slugs.length)
  })

  it('getTool resolves known slugs and rejects unknown', () => {
    expect(getTool('remove-background')?.title).toBe('Remove Image Background')
    expect(getTool('does-not-exist')).toBeUndefined()
  })

  it('all tools are live (no stubs left)', () => {
    const stubs = tools.filter((t) => t.status !== 'live').map((t) => t.slug)
    expect(stubs).toEqual([])
  })

  it('every tool belongs to exactly one category', () => {
    const inCats = categories.flatMap((c) => c.slugs)
    // все слаги категорий — реальные тулы
    for (const s of inCats) expect(getTool(s), `category slug ${s}`).toBeTruthy()
    // без дублей между категориями
    expect(new Set(inCats).size).toBe(inCats.length)
    // покрыты все тулы
    expect([...inCats].sort()).toEqual(tools.map((t) => t.slug).sort())
  })
})

describe('RELATED', () => {
  it('gives every live tool 4 distinct live neighbours, never itself', async () => {
    const { tools, RELATED } = await import('../../utils/tools')
    const live = new Set(tools.filter((t) => t.status === 'live').map((t) => t.slug))
    for (const slug of live) {
      const r = RELATED[slug]
      expect(r, slug).toBeDefined()
      expect(new Set(r).size, slug).toBe(4)
      expect(r, slug).not.toContain(slug)
      for (const s of r) expect(live.has(s), `${slug} → ${s}`).toBe(true)
    }
  })
})
