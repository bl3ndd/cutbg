<script setup lang="ts">
const { t } = useI18n()
const localePath = useLocalePath()

useHead({
  title: t('home.metaTitle'),
  meta: [{ name: 'description', content: t('home.metaDesc') }],
})

const trust = [
  { icon: 'lock', key: 'noUpload' },
  { icon: 'bolt', key: 'inBrowser' },
  { icon: 'tag', key: 'free' },
  { icon: 'ban', key: 'noWatermark' },
]
</script>

<template>
  <section class="mx-auto max-w-5xl px-4">
    <div class="pt-16 pb-10 max-w-2xl">
      <h1 class="text-4xl sm:text-5xl font-semibold leading-[1.08]" style="text-wrap: balance">
        {{ t('hero.titleA') }} {{ t('hero.titleB') }}
      </h1>
      <p class="mt-4 text-lg text-[color:var(--muted)]">{{ t('hero.subtitle') }}</p>

      <!-- Позиционирование с 13.11.2026: «подогнать файл под форму», а не «ещё один удалитель фона».
           Главное действие — сжатие до размера; паспорт и фон — следующие по спросу (GSC/GA). -->
      <div class="mt-7 flex flex-wrap items-center gap-3">
        <NuxtLink
          :to="localePath('/compress-image')"
          class="btn-accent inline-flex items-center gap-2 rounded-lg px-6 py-3.5 font-semibold"
        >
          <Icon name="compress-image" :size="19" :sw="1.8" /> {{ t('hero.cta') }}
        </NuxtLink>
        <NuxtLink
          :to="localePath('/resize-image-passport-photo')"
          class="inline-flex items-center gap-2 rounded-lg border border-[color:var(--border)] bg-[color:var(--surface)] px-5 py-3.5 font-semibold hover:border-[color:var(--accent)] transition-colors"
        >
          <Icon name="resize-image" :size="19" :sw="1.8" /> {{ t('hero.ctaPassport') }}
        </NuxtLink>
        <NuxtLink
          :to="localePath('/remove-background')"
          class="inline-flex items-center gap-2 rounded-lg border border-[color:var(--border)] bg-[color:var(--surface)] px-5 py-3.5 font-semibold hover:border-[color:var(--accent)] transition-colors"
        >
          <Icon name="remove-background" :size="19" :sw="1.8" /> {{ t('hero.ctaBg') }}
        </NuxtLink>
      </div>
      <div class="mt-4">
        <ul class="flex flex-wrap gap-x-4 gap-y-1">
          <li v-for="item in trust" :key="item.key" class="eyebrow">{{ t('trust.' + item.key) }}</li>
        </ul>
      </div>
    </div>

    <!-- Указатель верстака: витрина пресетов и полки тулов. Обе ниже первого экрана —
         гидрируются при прокрутке (TBT), ссылки работают и до гидрации. -->
    <div class="pb-14 space-y-9">
      <LazyPopularPresets hydrate-on-visible />
      <ToolSearch variant="home" />
      <LazyHomeToolGrid hydrate-on-visible />
    </div>

    <div class="max-w-2xl text-[color:var(--muted)] pb-20">
      <h2 class="text-2xl font-semibold text-[color:var(--text)]">{{ t('home.whyTitle') }}</h2>
      <p class="mt-3 leading-relaxed">{{ t('home.whyBody') }}</p>
      <h2 class="text-2xl font-semibold text-[color:var(--text)] mt-8">{{ t('home.freeTitle') }}</h2>
      <p class="mt-3 leading-relaxed">{{ t('home.freeBody') }}</p>
    </div>
  </section>
</template>
