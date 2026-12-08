import { describe, expect, it } from 'vitest'
import { blogLastmod, guideLastmod } from '../../server/utils/blogLastmod'

describe('blogLastmod', () => {
  it('takes the article date from frontmatter', () => {
    expect(blogLastmod('https://www.cutbg.org/blog/how-to-compress-images-for-email')).toBe('2026-07-16')
    expect(blogLastmod('/id/blog/how-to-compress-images-for-email/')).toBe('2026-07-16')
  })
  it('leaves non-blog and unknown URLs without lastmod', () => {
    expect(blogLastmod('https://www.cutbg.org/compress-image')).toBeUndefined()
    expect(blogLastmod('/blog')).toBeUndefined()
    expect(blogLastmod('/blog/no-such-article')).toBeUndefined()
  })
})

describe('guideLastmod', () => {
  it('takes the date from the guide under the page, per locale', () => {
    expect(guideLastmod('https://www.cutbg.org/rotate-pdf')).toBe('2026-11-13')
    expect(guideLastmod('/id/rotate-pdf/')).toBe('2026-11-13')
    expect(guideLastmod('/alternatives/remove-bg')).toBe('2026-11-25')
  })
  it('leaves pages without a dated guide alone', () => {
    expect(guideLastmod('https://www.cutbg.org/')).toBeUndefined()
    expect(guideLastmod('/about')).toBeUndefined()
    expect(guideLastmod('/no-such-tool')).toBeUndefined()
  })
})
