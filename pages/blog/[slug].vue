<script setup lang="ts">
import { blogCtaFor, blogCtaPath } from '~/utils/blog-cta'
import { getCompressPreset, getResizePreset } from '~/utils/presets'
import { getTool } from '~/utils/tools'

const route = useRoute()
const { t, te, locale } = useI18n()
const localePath = useLocalePath()
const { compressParams, resizeParams } = usePresetText()

const { data: article } = await useAsyncData(
  `article-${locale.value}-${route.params.slug}`,
  () => $fetch(`/api/article/${route.params.slug}`, { query: { locale: locale.value } }),
  { watch: [locale] },
)
if (!article.value) throw createError({ statusCode: 404, statusMessage: 'Article not found', fatal: true })

const SITE = 'https://www.cutbg.org'
// Каноникал/hreflang для самой страницы ставит useLocaleHead в app.vue (per-route).
// Здесь — только Article JSON-LD, привязанный к текущему локализованному URL.
useHead(() => ({
  title: `${article.value!.title} | cutbg`,
  meta: [{ name: 'description', content: article.value!.description }],
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: article.value!.title,
        description: article.value!.description,
        image: `${SITE}/og.png`, // без image Google не даёт Article rich results
        datePublished: article.value!.date,
        dateModified: article.value!.date,
        inLanguage: locale.value,
        author: { '@type': 'Organization', name: 'cutbg', url: SITE },
        publisher: { '@type': 'Organization', name: 'cutbg', url: SITE },
        mainEntityOfPage: `${SITE}${route.path}`,
      }),
    },
  ],
}))

// CTA на тул/пресет, который решает задачу статьи (см. utils/blog-cta.ts).
const cta = computed(() => {
  const c = blogCtaFor(String(route.params.slug), article.value?.tool || '')
  if (!c) return null
  let label = ''
  let icon = c.slug
  if (c.kind === 'compress') {
    const p = getCompressPreset(c.slug)
    if (p) label = t('presetCompress.h1', compressParams(p))
    icon = 'compress-image'
  } else if (c.kind === 'resize') {
    const p = getResizePreset(c.slug)
    if (p) label = t('presetResize.h1', resizeParams(p))
    icon = 'resize-image'
  } else {
    const tool = getTool(c.slug)
    if (tool) label = te(`tools.${c.slug}.title`) ? t(`tools.${c.slug}.title`) : tool.title
  }
  if (!label) return null
  return { label, to: localePath(blogCtaPath(c)), icon }
})

function fmt(d: string) {
  return new Date(d).toLocaleDateString(locale.value, { year: 'numeric', month: 'long', day: 'numeric' })
}
</script>

<template>
  <article v-if="article" class="mx-auto max-w-2xl px-4 pt-12 pb-8">
    <NuxtLink :to="localePath('/blog')" class="inline-flex items-center gap-1.5 text-sm text-[color:var(--muted)] link-accent transition-colors">
      <Icon name="arrow-left" :size="15" :sw="2.2" /> {{ t('blog.title') }}
    </NuxtLink>
    <h1 class="mt-4 text-3xl sm:text-4xl font-semibold tracking-tight leading-tight">{{ article.title }}</h1>
    <p class="mt-3 text-sm text-[color:var(--muted-2)]">{{ fmt(article.date) }}</p>
    <ToolCta v-if="cta" v-bind="cta" class="mt-6" />
    <div class="article mt-8" v-html="article.html" />
    <ToolCta v-if="cta" v-bind="cta" class="mt-10" />
  </article>
</template>
