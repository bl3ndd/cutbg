<script setup lang="ts">
import { getTool } from '~/utils/tools'

const route = useRoute()
const { t } = useI18n()
const localePath = useLocalePath()
const tools = useLocalizedTools()
const tool = computed(() => tools.value.find((tv) => tv.slug === (route.params.slug as string)))

// Неизвестный слаг → 404
if (!getTool(route.params.slug as string)) {
  throw createError({ statusCode: 404, statusMessage: 'Tool not found', fatal: true })
}

useHead(() => ({
  title: `${t('ui.site.soon.metaTitle', { title: tool.value!.title })} | cutbg`,
  meta: [{ name: 'description', content: tool.value!.description }],
}))
</script>

<template>
  <section v-if="tool" class="mx-auto max-w-3xl px-4 pt-12 text-center">
    <div class="flex justify-center">
      <ToolIcon :slug="tool.slug" :tile="64" :radius="12" :size="30" />
    </div>
    <h1 class="mt-4 text-3xl sm:text-4xl font-semibold tracking-tight">{{ tool.title }}</h1>
    <p class="mt-3 text-[color:var(--muted)] max-w-xl mx-auto">{{ tool.description }}</p>

    <div class="mt-10 rounded-2xl border border-[color:var(--border)] bg-[color:var(--surface)] p-10">
      <p class="inline-flex items-center gap-2 text-[color:var(--muted-2)]"><Icon name="construction" :size="18" /> {{ t('ui.site.soon.title') }}</p>
      <p class="mt-2 text-sm text-[color:var(--muted-2)]">
        {{ t('ui.site.soon.body') }}
      </p>
      <NuxtLink
        :to="localePath('/')"
        class="inline-flex items-center gap-2 mt-6 rounded-xl btn-accent px-5 py-2.5 font-semibold transition"
      >
        <Icon name="arrow-left" :size="16" :sw="2.2" /> {{ t('ui.site.browseAll') }}
      </NuxtLink>
    </div>
  </section>
</template>
