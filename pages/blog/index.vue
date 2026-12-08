<script setup lang="ts">
const { t, locale } = useI18n()
const localePath = useLocalePath()

const { data: articles } = await useAsyncData(
  `articles-${locale.value}`,
  () => $fetch('/api/articles', { query: { locale: locale.value } }),
  { watch: [locale] },
)

useHead(() => ({
  title: t('blog.metaTitle'),
  meta: [{ name: 'description', content: t('blog.metaDesc') }],
}))

function fmt(d: string) {
  return new Date(d).toLocaleDateString(locale.value, { year: 'numeric', month: 'short', day: 'numeric' })
}
</script>

<template>
  <section class="mx-auto max-w-3xl px-4 pt-12">
    <h1 class="text-3xl sm:text-4xl font-semibold tracking-tight">{{ t('blog.title') }}</h1>
    <p class="mt-3 text-[color:var(--muted)]">{{ t('blog.sub') }}</p>

    <div class="mt-10 space-y-4 pb-10">
      <NuxtLink
        v-for="a in articles"
        :key="a.slug"
        :to="localePath(`/blog/${a.slug}`)"
        class="group block rounded-2xl border border-[color:var(--border)] bg-[color:var(--surface)] p-5 shadow-[0_6px_20px_-8px_rgba(30,34,51,.1)] transition"
      >
        <p class="text-xs text-[color:var(--muted-2)]">{{ fmt(a.date) }}</p>
        <h2 class="mt-1 font-bold text-lg text-[color:var(--text)] group-hover:text-[color:var(--accent)] transition-colors">
          {{ a.title }}
        </h2>
        <p class="mt-1 text-sm text-[color:var(--muted)]">{{ a.description }}</p>
      </NuxtLink>
    </div>
  </section>
</template>
