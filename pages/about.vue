<script setup lang="ts">
const { t } = useI18n()
const localePath = useLocalePath()
useHead(() => ({
  title: t('ui.site.about.metaTitle'),
  meta: [{ name: 'description', content: t('ui.site.about.metaDesc') }],
}))
</script>

<template>
  <section class="mx-auto max-w-2xl px-4 pt-12 pb-8">
    <h1 class="text-3xl sm:text-4xl font-semibold tracking-tight">{{ t('ui.site.about.h1') }}</h1>
    <div class="article mt-8">
      <i18n-t keypath="ui.site.about.intro" tag="p" scope="global">
        <template #name><strong>cutbg</strong></template>
        <template #inBrowser><strong>{{ t('ui.site.about.inBrowser') }}</strong></template>
      </i18n-t>

      <h2>{{ t('ui.site.about.whyTitle') }}</h2>
      <p>{{ t('ui.site.about.whyBody') }}</p>

      <h2>{{ t('ui.site.about.freeTitle') }}</h2>
      <p>{{ t('ui.site.about.freeBody') }}</p>

      <h2>{{ t('ui.site.about.whoTitle') }}</h2>
      <i18n-t keypath="ui.site.about.whoBody" tag="p" scope="global">
        <template #link><NuxtLink :to="localePath('/contact')" class="text-[color:var(--accent)]">{{ t('ui.site.about.contactLink') }}</NuxtLink></template>
      </i18n-t>
      <i18n-t keypath="ui.site.about.whoGithub" tag="p" scope="global">
        <template #github><a href="https://github.com/bl3ndd" target="_blank" rel="noopener me" class="text-[color:var(--accent)]">GitHub (bl3ndd)</a></template>
      </i18n-t>

      <h2>{{ t('ui.site.about.openTitle') }}</h2>
      <i18n-t keypath="ui.site.about.openBody" tag="p" scope="global">
        <template #github><a href="https://github.com/bl3ndd/cutbg" target="_blank" rel="noopener" class="text-[color:var(--accent)]">GitHub</a></template>
      </i18n-t>

      <p>{{ t('ui.site.about.ready') }} <NuxtLink :to="localePath('/')" class="text-[color:var(--accent)]">{{ t('ui.site.browseAll') }} →</NuxtLink></p>
    </div>
  </section>
</template>
