<script setup lang="ts">
const { t } = useI18n()
const localePath = useLocalePath()
// Адрес держим вне сообщений: '@' в vue-i18n — синтаксис linked-сообщений.
const EMAIL = 'hello@cutbg.org'
useHead(() => ({
  title: t('ui.site.contact.metaTitle'),
  meta: [{ name: 'description', content: t('ui.site.contact.metaDesc') }],
}))
</script>

<template>
  <section class="mx-auto max-w-2xl px-4 pt-12 pb-8">
    <h1 class="text-3xl sm:text-4xl font-semibold tracking-tight">{{ t('ui.site.contact.h1') }}</h1>
    <div class="article mt-8">
      <p>{{ t('ui.site.contact.intro') }}</p>

      <h2>{{ t('ui.site.contact.emailTitle') }}</h2>
      <i18n-t keypath="ui.site.contact.emailBody" tag="p" scope="global">
        <template #email><a :href="`mailto:${EMAIL}`" class="text-[color:var(--accent)]">{{ EMAIL }}</a></template>
      </i18n-t>

      <h2>{{ t('ui.site.contact.includeTitle') }}</h2>
      <ul>
        <li>{{ t('ui.site.contact.includeBug') }}</li>
        <li>{{ t('ui.site.contact.includeRequest') }}</li>
      </ul>

      <p>{{ t('ui.site.contact.rather') }} <NuxtLink :to="localePath('/')" class="text-[color:var(--accent)]">{{ t('ui.site.browseAll') }} →</NuxtLink></p>
    </div>
  </section>
</template>
