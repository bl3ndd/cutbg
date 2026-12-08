<script setup lang="ts">
const props = defineProps<{ slug: string }>()
const { locale } = useI18n()

// Рендерится на сервере (пререндер): текст гайда должен быть в HTML для поисковика.
const { data: guide } = await useAsyncData(
  () => `guide:${locale.value}:${props.slug}`,
  () => $fetch('/api/guide', { query: { slug: props.slug, locale: locale.value } }),
  { watch: [() => props.slug, locale] },
)
</script>

<template>
  <section v-if="guide?.html" class="mx-auto max-w-3xl px-4 mt-16">
    <h2 v-if="guide.title" class="text-2xl font-semibold text-[color:var(--text)]">{{ guide.title }}</h2>
    <div class="article mt-4" v-html="guide.html" />
  </section>
</template>
