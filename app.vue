<script setup lang="ts">
import { getTool } from '~/utils/tools'
import { isGoogleIndexable } from '~/utils/indexing'
import { ogImagePath } from '~/utils/og'

// Канонический хост = как сейчас резолвится прод (apex 308→www).
const SITE = 'https://www.cutbg.org'
// Плейсхолдер имени страницы в Breadcrumb JSON-LD — подменяется в tags:resolve (см. ниже).
const PAGE_NAME = '__CUTBG_PAGE_NAME__'

const route = useRoute()
const { t, te, locale } = useI18n()
const localePath = useLocalePath()
const localeHead = useLocaleHead() // htmlAttrs(lang/dir) + canonical + hreflang-альтернаты + og:locale + og:url

// slug без префикса локали (/es/crop-image -> crop-image)
const slug = computed(() => {
  const parts = route.path.replace(/^\//, '').replace(/\/$/, '').split('/')
  return parts[0] === locale.value && parts.length > 1 ? parts.slice(1).join('/') : parts.join('/')
})

const tl = (key: string, fallback: string) => (te(key) ? t(key) : fallback)

const tool = computed(() => getTool(slug.value))
// своя карточка для соцсетей у страниц из utils/og.ts, у остальных — общая /og.png
const ogImage = computed(() => SITE + ogImagePath(slug.value, locale.value))
const seo = computed(() => {
  const tv = tool.value
  const url = SITE + (route.path !== '/' ? route.path.replace(/\/$/, '') : '/')
  if (tv) {
    return {
      title: tl(`tools.${tv.slug}.title`, tv.title),
      metaTitle: tl(`tools.${tv.slug}.metaTitle`, tv.title),
      desc: tl(`tools.${tv.slug}.metaDesc`, tv.description),
      url,
    }
  }
  return { title: t('home.metaTitle'), metaTitle: t('home.metaTitle'), desc: t('home.metaDesc'), url }
})

const faq = useLocalizedFaq(slug)

// i18n сам ставит canonical и og:url, но только для локализуемых роутов.
// about/privacy/contact/alternatives выключены из i18n (defineI18nRoute(false)) —
// им ставим свои, иначе у них нет ни canonical, ни og:url. Дубль og:url на
// локализуемых страницах тоже отсюда: раньше мы писали свой поверх i18n-ного.
// Индексируем только ядро сайта (utils/indexing.ts). Остальные страницы работают как
// обычно, но с noindex, а hreflang ссылается лишь на индексируемые версии: альтернатива
// с noindex — противоречивый сигнал, из-за которого Google путает canonical.
// noindex — только для Google (meta googlebot): у него крошечный бюджет обхода и 2 URL в индексе,
// а Bing (= DuckDuckGo) спокойно держит все ~1500 страниц, и половина его показов идёт с
// ja/pt/zh/de/es — см. bing-report от 29.10.2026. Bing и Яндекс meta googlebot игнорируют.
// С 10.12.2026 для Google — только 20 страниц (GOOGLE_INDEXED); sitemap для Bing — по isIndexable.
const indexable = computed(() => isGoogleIndexable(route.path))
const i18nLinks = computed(() =>
  (localeHead.value.link || []).filter(
    (l) => l.rel !== 'alternate' || (indexable.value && typeof l.href === 'string' && isGoogleIndexable(l.href)),
  ),
)

const hasI18nCanonical = computed(() => (localeHead.value.link || []).some((l) => l.rel === 'canonical'))
const hasI18nOgUrl = computed(() => (localeHead.value.meta || []).some((m) => m.property === 'og:url'))

// og/twitter/breadcrumb раньше брали title/description тула, а для всего остального
// (пресеты, convert-пары, блог, alternatives, about…) — главной: в соцсетях все эти
// страницы выглядели одной карточкой. Свои title/description страницы ставят через
// useHead, а итог известен только после слияния всех entries — поэтому подменяем
// значения на этапе tags:resolve (title к этому моменту уже прошёл titleTemplate).
const shortTitle = (s: string) => s.replace(/\s*[|—–-]\s*cutbg\s*$/, '')
const head = injectHead()
head.use({
  key: 'cutbg:social-from-page',
  hooks: {
    'tags:resolve': (ctx) => {
      const title = ctx.tags.find((tag) => tag.tag === 'title')?.textContent
      const desc = ctx.tags.find((tag) => tag.tag === 'meta' && tag.props.name === 'description')?.props.content
      const name = typeof title === 'string' && title ? shortTitle(title) : ''
      for (const tag of ctx.tags) {
        if (tag.tag === 'meta') {
          const k = tag.props.property || tag.props.name
          if (name && (k === 'og:title' || k === 'twitter:title')) tag.props.content = name
          if (desc && (k === 'og:description' || k === 'twitter:description')) tag.props.content = desc
        } else if (tag.tag === 'script' && typeof tag.innerHTML === 'string' && tag.innerHTML.includes(PAGE_NAME)) {
          tag.innerHTML = tag.innerHTML.replace(PAGE_NAME, JSON.stringify(name || 'cutbg').slice(1, -1))
        }
      }
    },
  },
})

useHead(() => ({
  htmlAttrs: localeHead.value.htmlAttrs,
  title: seo.value.metaTitle,
  titleTemplate: (title?: string) => (title && title.includes('cutbg') ? title : `${title} | cutbg`),
  link: [
    ...i18nLinks.value,
    ...(hasI18nCanonical.value ? [] : [{ rel: 'canonical', href: seo.value.url }]),
  ],
  meta: [
    ...(localeHead.value.meta || []),
    ...(indexable.value ? [] : [{ name: 'googlebot', content: 'noindex, follow' }]),
    { name: 'description', content: seo.value.desc },
    // Контент ниже — дефолт; реальные title/description страницы подставляет хук выше.
    { property: 'og:title', content: seo.value.title },
    { property: 'og:description', content: seo.value.desc },
    ...(hasI18nOgUrl.value ? [] : [{ property: 'og:url', content: seo.value.url }]),
    { property: 'og:type', content: 'website' },
    { property: 'og:site_name', content: 'cutbg' },
    { property: 'og:image', content: ogImage.value },
    { property: 'og:image:width', content: '1200' },
    { property: 'og:image:height', content: '630' },
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:title', content: seo.value.title },
    { name: 'twitter:description', content: seo.value.desc },
    { name: 'twitter:image', content: ogImage.value },
    { name: 'theme-color', content: '#f2efe8' },
  ],
  script: [
    // WebApplication — только для настоящих тулов: блог/about/alternatives приложением не являются.
    ...(tool.value
      ? [
          {
            type: 'application/ld+json',
            innerHTML: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'WebApplication',
              name: `${seo.value.title} — cutbg`,
              url: seo.value.url,
              applicationCategory: 'MultimediaApplication',
              operatingSystem: 'Any (web browser)',
              browserRequirements: 'Requires JavaScript',
              description: seo.value.desc,
              offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
            }),
          },
        ]
      : []),
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Organization',
        name: 'cutbg',
        url: SITE,
        logo: `${SITE}/pwa-512x512.png`,
      }),
    },
    ...(slug.value && slug.value !== locale.value
      ? [
          {
            type: 'application/ld+json',
            innerHTML: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'BreadcrumbList',
              itemListElement: [
                // Главная — своей локали (/es), а не всегда английская.
                { '@type': 'ListItem', position: 1, name: 'cutbg', item: SITE + localePath('/') },
                { '@type': 'ListItem', position: 2, name: tool.value ? seo.value.title : PAGE_NAME, item: seo.value.url },
              ],
            }),
          },
        ]
      : []),
    ...(faq.value
      ? [
          {
            type: 'application/ld+json',
            innerHTML: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'FAQPage',
              mainEntity: faq.value.map((f) => ({
                '@type': 'Question',
                name: f.q,
                acceptedAnswer: { '@type': 'Answer', text: f.a },
              })),
            }),
          },
        ]
      : []),
  ],
}))
</script>

<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>
