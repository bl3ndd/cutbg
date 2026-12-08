// Куда статья блога ведёт читателя. Статьи и тулы/пресеты делят запросы (GSC:
// /blog/compress-image-to-100kb и пресет /compress-image-to-100kb ловят один и тот
// же «compress image to 100kb»). Блог остаётся объяснялкой, а CTA вверху и внизу
// статьи ведёт на страницу, которая решает задачу в один клик, — она и должна
// быть очевидной целью. Нет в карте — берём tool из frontmatter статьи.
export type BlogCta =
  | { kind: 'tool'; slug: string }
  | { kind: 'compress'; slug: string }
  | { kind: 'resize'; slug: string }

export const blogCtas: Record<string, BlogCta> = {
  'compress-image-to-100kb': { kind: 'compress', slug: '100kb' },
  'how-big-is-100-kb-image-file-sizes-explained': { kind: 'compress', slug: '100kb' },
  'crop-photo-into-circle': { kind: 'tool', slug: 'circle-crop' },
  'convert-webp-to-jpg': { kind: 'tool', slug: 'convert-image' },
  'resize-image-1200x627': { kind: 'resize', slug: 'linkedin-post' },
  '1200x627-vs-1200x628-link-preview-image': { kind: 'resize', slug: 'linkedin-post' },
  'resize-photo-for-passport-2x2-inches': { kind: 'resize', slug: 'passport-photo' },
  'combine-images-into-one-pdf': { kind: 'tool', slug: 'image-to-pdf' },
}

export function blogCtaFor(articleSlug: string, frontmatterTool: string): BlogCta | null {
  if (blogCtas[articleSlug]) return blogCtas[articleSlug]
  return frontmatterTool ? { kind: 'tool', slug: frontmatterTool } : null
}

export function blogCtaPath(cta: BlogCta): string {
  switch (cta.kind) {
    case 'compress':
      return `/compress-image-to-${cta.slug}`
    case 'resize':
      return `/resize-image-${cta.slug}`
    default:
      return `/${cta.slug}`
  }
}
