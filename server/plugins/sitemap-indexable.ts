import { INDEXED_EXTRA, INDEXED_LOCALES, isIndexable } from '../../utils/indexing'
import { blogLastmod, guideLastmod } from '../utils/blogLastmod'

// В sitemap — только индексируемое ядро (utils/indexing.ts), и в hreflang-альтернативах
// внутри sitemap тоже. Страницы с noindex Google по sitemap обходить незачем.
export default defineNitroPlugin((nitro) => {
  nitro.hooks.hook('sitemap:resolved', (ctx) => {
    ctx.urls = ctx.urls.filter((u) => isIndexable(String(u.loc)))
    for (const u of ctx.urls) {
      if (Array.isArray(u.alternatives)) u.alternatives = u.alternatives.filter((a) => isIndexable(String(a.href)))
      // lastmod только там, где дата настоящая: у статей (date) и у страниц с гайдом (updated).
      const lastmod = blogLastmod(String(u.loc)) ?? guideLastmod(String(u.loc))
      if (lastmod) u.lastmod = lastmod
    }
  })
  // Языковые sitemap-ы без индексируемых страниц (de-DE.xml и т.п.) пустые — в индекс
  // sitemap-ов их не выносим, чтобы Search Console не ругался на пустые файлы.
  nitro.hooks.hook('sitemap:index-resolved', (ctx) => {
    const keep = new Set(['en', ...INDEXED_LOCALES, ...INDEXED_EXTRA.map((p) => p.split('/')[0])])
    ctx.sitemaps = ctx.sitemaps.filter((s) => {
      const name = (s as { _sitemapName?: string })._sitemapName
      return !name || keep.has(name.split('-')[0])
    })
  })
})
