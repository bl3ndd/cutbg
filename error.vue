<script setup lang="ts">
defineProps<{ error: { statusCode: number; message?: string } }>()
const { t } = useI18n()
const localePath = useLocalePath()
useHead(() => ({ title: t('ui.site.error.metaTitle') }))
</script>

<template>
  <div class="min-h-screen flex flex-col items-center justify-center text-center px-4">
    <NuxtLink :to="localePath('/')" class="flex items-center gap-2 font-extrabold text-lg tracking-tight absolute top-4 left-4">
      <span class="grid place-items-center w-7 h-7 rounded-lg text-white" style="background: linear-gradient(135deg, #6366f1, #22d3ee)">
        <Icon name="crop-image" :size="16" :sw="2.2" />
      </span>
      cut<span class="grad-text">bg</span>
    </NuxtLink>
    <div class="text-7xl font-extrabold grad-text">{{ error?.statusCode || 404 }}</div>
    <h1 class="mt-4 text-2xl font-bold">{{ t('ui.site.error.title') }}</h1>
    <p class="mt-2 text-slate-500 dark:text-slate-400">{{ t('ui.site.error.body') }}</p>
    <NuxtLink
      :to="localePath('/')"
      class="btn-brand inline-flex items-center gap-2 mt-6 rounded-xl px-6 py-3 font-semibold transition"
    >
      <Icon name="arrow-left" :size="16" :sw="2.2" /> {{ t('ui.site.error.back') }}
    </NuxtLink>
  </div>
</template>
