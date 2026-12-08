import { readdirSync, readFileSync } from 'node:fs'
import { describe, it, expect } from 'vitest'
import { blogCtaFor, blogCtaPath, blogCtas } from '../../utils/blog-cta'
import { getCompressPreset, getResizePreset } from '../../utils/presets'
import { getTool } from '../../utils/tools'

const blogDir = new URL('../../content/blog/', import.meta.url)
const articles = readdirSync(blogDir)

function exists(c: ReturnType<typeof blogCtaFor>) {
  if (!c) return false
  if (c.kind === 'compress') return !!getCompressPreset(c.slug)
  if (c.kind === 'resize') return !!getResizePreset(c.slug)
  return getTool(c.slug)?.status === 'live'
}

describe('blog → tool CTA', () => {
  it('every mapped article exists and points at a real page', () => {
    for (const [slug, c] of Object.entries(blogCtas)) {
      expect(articles, slug).toContain(slug)
      expect(exists(c), slug).toBe(true)
    }
  })
  it('every article resolves to a live CTA target', () => {
    for (const slug of articles) {
      const tool = /^tool:\s*["']?([a-z0-9-]+)/m.exec(readFileSync(new URL(`${slug}/en.md`, blogDir), 'utf8'))?.[1] || ''
      expect(exists(blogCtaFor(slug, tool)), slug).toBe(true)
    }
  })
  it('articles that share a query with a preset point at that preset', () => {
    expect(blogCtaPath(blogCtaFor('compress-image-to-100kb', 'compress-image')!)).toBe('/compress-image-to-100kb')
    expect(blogCtaPath(blogCtaFor('crop-photo-into-circle', 'crop-image')!)).toBe('/circle-crop')
    expect(blogCtaPath(blogCtaFor('convert-webp-to-jpg', 'convert-image')!)).toBe('/convert-image')
    expect(blogCtaPath(blogCtaFor('resize-image-1200x627', 'resize-image')!)).toBe('/resize-image-linkedin-post')
  })
})
