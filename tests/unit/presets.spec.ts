import { describe, it, expect } from 'vitest'
import { compressPresets, compressTargetBytes, resizePresets, getCompressPreset, getResizePreset, presetDims } from '../../utils/presets'

describe('compress presets', () => {
  it('has presets with valid fields', () => {
    expect(compressPresets.length).toBeGreaterThan(0)
    for (const p of compressPresets) {
      expect(p.slug).toMatch(/^[a-z0-9]+$/)
      expect(p.kb).toBeGreaterThan(0)
      expect(p.label.length).toBeGreaterThan(0)
    }
  })
  it('slugs are unique', () => {
    const s = compressPresets.map((p) => p.slug)
    expect(new Set(s).size).toBe(s.length)
  })
  it('getCompressPreset resolves and rejects', () => {
    expect(getCompressPreset('100kb')?.kb).toBe(100)
    expect(getCompressPreset('nope')).toBeUndefined()
  })
})

describe('resize presets', () => {
  it('has presets with valid fields', () => {
    expect(resizePresets.length).toBeGreaterThan(0)
    for (const p of resizePresets) {
      expect(p.slug).toMatch(/^[a-z0-9-]+$/)
      expect(p.w).toBeGreaterThan(0)
      expect(p.h).toBeGreaterThan(0)
      expect(p.name.length).toBeGreaterThan(0)
    }
  })
  it('slugs are unique', () => {
    const s = resizePresets.map((p) => p.slug)
    expect(new Set(s).size).toBe(s.length)
  })
  it('dimensions are unique (no duplicate pages)', () => {
    const dims = resizePresets.map((p) => `${p.w}x${p.h}`)
    expect(new Set(dims).size).toBe(dims.length)
  })
  it('passport photo carries the US passport / DS-160 file limit', () => {
    expect(getResizePreset('passport-photo')).toMatchObject({ w: 600, h: 600, maxKB: 240 })
  })
  it('getResizePreset resolves and presetDims formats', () => {
    const ig = getResizePreset('instagram-post')
    expect(ig?.w).toBe(1080)
    expect(presetDims(ig!)).toBe('1080 × 1080')
    expect(getResizePreset('nope')).toBeUndefined()
  })
})

describe('compressTargetBytes', () => {
  it('reads a preset decimally in its own unit', () => {
    expect(compressTargetBytes(getCompressPreset('100kb')!)).toBe(100_000)
    expect(compressTargetBytes(getCompressPreset('2mb')!)).toBe(2_000_000)
    expect(compressTargetBytes(getCompressPreset('5mb')!)).toBe(5_000_000)
  })
})
