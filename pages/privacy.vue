<script setup lang="ts">
const { t } = useI18n()
const localePath = useLocalePath()
useHead(() => ({
  title: t('ui.site.privacy.metaTitle'),
  meta: [{ name: 'description', content: t('ui.site.privacy.metaDesc') }],
}))
</script>

<template>
  <section class="mx-auto max-w-2xl px-4 pt-12 pb-8">
    <h1 class="text-3xl sm:text-4xl font-semibold tracking-tight">{{ t('ui.site.privacy.h1') }}</h1>
    <div class="article mt-8">
      <p>{{ t('ui.site.privacy.intro') }}</p>

      <h2>{{ t('ui.site.privacy.uploadTitle') }}</h2>
      <i18n-t keypath="ui.site.privacy.uploadBody" tag="p" scope="global">
        <template #never><strong>{{ t('ui.site.privacy.never') }}</strong></template>
      </i18n-t>

      <h2>{{ t('ui.site.privacy.accountsTitle') }}</h2>
      <p>{{ t('ui.site.privacy.accountsBody') }}</p>

      <h2>{{ t('ui.site.privacy.analyticsTitle') }}</h2>
      <p>{{ t('ui.site.privacy.analyticsBody') }}</p>

      <h2>{{ t('ui.site.privacy.cookiesTitle') }}</h2>
      <p>{{ t('ui.site.privacy.cookiesBody') }}</p>

      <h2>{{ t('ui.site.privacy.adsTitle') }}</h2>
      <p>{{ t('ui.site.privacy.adsBody') }}</p>

      <h2>{{ t('ui.site.privacy.contactTitle') }}</h2>
      <i18n-t keypath="ui.site.privacy.contactBody" tag="p" scope="global">
        <template #link><NuxtLink :to="localePath('/contact')" class="text-[color:var(--accent)]">{{ t('ui.site.privacy.contactLink') }}</NuxtLink></template>
      </i18n-t>
    </div>
  </section>
</template>
