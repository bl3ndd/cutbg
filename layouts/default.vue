<script setup lang="ts">
import { alternatives } from '~/utils/alternatives'
import { LAST_LOCALE_KEY } from '~/utils/share'
import { RELATED } from '~/utils/tools'

const { t, locale } = useI18n()
const localePath = useLocalePath()
const route = useRoute()
const tools = useLocalizedTools()

// slug текущей страницы без префикса локали (/es/crop-image -> crop-image)
const slug = computed(() => {
  const parts = route.path.replace(/^\//, '').replace(/\/$/, '').split('/')
  return parts[0] === locale.value && parts.length > 1 ? parts.slice(1).join('/') : parts.join('/')
})
const faq = useLocalizedFaq(slug)

// Последняя локаль, на которой человек пользовался сайтом, — по ней /share
// (куда SW шлёт без префикса языка) выбирает язык. Саму /share не считаем.
if (import.meta.client) {
  watch(
    locale,
    (code) => {
      if (slug.value === 'share') return
      try {
        localStorage.setItem(LAST_LOCALE_KEY, code)
      } catch {
        /* приватный режим */
      }
    },
    { immediate: true },
  )
}
// 4 тула по смыслу (RELATED в utils/tools.ts).
const related = computed(() =>
  (RELATED[slug.value] ?? []).map((s) => tools.value.find((tv) => tv.slug === s)).filter((tv) => !!tv),
)
</script>

<template>
  <div class="min-h-screen flex flex-col">
    <header class="border-b border-[color:var(--border)] bg-[color:var(--bg)]/85 backdrop-blur sticky top-0 z-10">
      <div class="relative mx-auto max-w-5xl px-4 h-16 flex items-center justify-between">
        <NuxtLink :to="localePath('/')" class="flex items-center gap-2.5 text-[19px] font-semibold tracking-tight">
          <!-- Знак — тот же, что в фавиконке, иконке PWA и на Product Hunt: клетка
               прозрачности 2×2 в цвете акцента. Одна картинка на обе темы. -->
          <img src="/favicon.svg" alt="" width="32" height="32" class="w-8 h-8 shrink-0">
          cut<span class="text-[color:var(--accent)]">bg</span>
        </NuxtLink>
        <div class="flex items-center gap-2 sm:gap-4">
          <nav class="hidden sm:flex items-center gap-6 text-sm text-[color:var(--muted)]">
            <NuxtLink :to="localePath('/remove-background')" class="link-accent transition-colors">{{ t('nav.removeBg') }}</NuxtLink>
            <NuxtLink :to="localePath('/compress-image')" class="link-accent transition-colors">{{ t('nav.compress') }}</NuxtLink>
            <NuxtLink :to="localePath('/heic-to-jpg')" class="link-accent transition-colors">{{ t('nav.heic') }}</NuxtLink>
            <NuxtLink :to="localePath('/blog')" class="link-accent transition-colors">{{ t('blog.title') }}</NuxtLink>
          </nav>
          <ToolSearch variant="header" />
          <ClientOnly><InstallButton /></ClientOnly>
          <ClientOnly><LanguageSwitcher /></ClientOnly>
          <ClientOnly><ThemeToggle /></ClientOnly>
        </div>
      </div>
    </header>

    <main class="flex-1">
      <slot />

      <!-- Гайд и FAQ ниже первого экрана — гидрируем, когда доскроллили (TBT). -->
      <LazyPageGuide v-if="slug" :slug="slug" hydrate-on-visible />

      <section v-if="related.length" class="mx-auto max-w-3xl px-4 mt-16">
        <h2 class="eyebrow flex items-center gap-3">
          {{ t('related') }}
          <span class="h-px flex-1 bg-[color:var(--border)]" />
        </h2>
        <div class="mt-3 grid grid-cols-2 sm:grid-cols-4 gap-2">
          <NuxtLink
            v-for="tool in related"
            :key="tool.slug"
            :to="localePath(`/${tool.slug}`)"
            class="group flex items-center gap-3 rounded-lg border border-[color:var(--border)] bg-[color:var(--surface)] p-3 transition-colors hover:border-[color:var(--accent)]"
          >
            <ToolIcon :slug="tool.slug" :tile="32" :radius="7" :size="17" />
            <span class="text-[13px] leading-tight text-[color:var(--muted)] group-hover:text-[color:var(--text)] transition-colors">{{ tool.title }}</span>
          </NuxtLink>
        </div>
      </section>

      <LazyFaqBlock v-if="faq" :items="faq" hydrate-on-visible />
    </main>

    <footer class="border-t border-[color:var(--border)] bg-[color:var(--surface)] mt-16">
      <div class="mx-auto max-w-5xl px-4 py-10">
        <p class="eyebrow mb-4">{{ t('footer.allTools') }}</p>
        <div class="grid grid-cols-2 sm:grid-cols-3 gap-y-2.5 gap-x-4 text-sm">
          <NuxtLink
            v-for="tool in tools"
            :key="tool.slug"
            :to="localePath(`/${tool.slug}`)"
            class="group flex items-center gap-2.5 text-[color:var(--muted)] link-accent transition-colors"
          >
            <ToolIcon :slug="tool.slug" :tile="24" :radius="6" :size="14" />
            {{ tool.title }}
          </NuxtLink>
        </div>
        <div class="mt-6 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
          <span class="text-[color:var(--muted-2)]">{{ t('ui.site.nav.freeAltTo') }}</span>
          <NuxtLink
            v-for="alt in alternatives" :key="alt.slug"
            :to="localePath(`/alternatives/${alt.slug}`)"
            class="text-[color:var(--muted)] link-accent transition-colors"
          >{{ alt.competitor }}</NuxtLink>
        </div>
        <nav class="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm text-[color:var(--muted)]">
          <NuxtLink :to="localePath('/about')" class="link-accent transition-colors">{{ t('ui.site.nav.about') }}</NuxtLink>
          <NuxtLink :to="localePath('/privacy')" class="link-accent transition-colors">{{ t('ui.site.nav.privacy') }}</NuxtLink>
          <NuxtLink :to="localePath('/contact')" class="link-accent transition-colors">{{ t('ui.site.nav.contact') }}</NuxtLink>
          <NuxtLink :to="localePath('/donate')" class="link-accent transition-colors">{{ t('ui.site.nav.donate') }}</NuxtLink>
          <NuxtLink :to="localePath('/blog')" class="link-accent transition-colors">{{ t('blog.title') }}</NuxtLink>
          <!-- Исходники: AGPL-3.0 требует ссылку на код того, что работает на сайте (зеркало — publish-public.yml). -->
          <a href="https://github.com/bl3ndd/cutbg" target="_blank" rel="noopener" class="link-accent transition-colors">GitHub · AGPL-3.0</a>
        </nav>
        <p class="mt-5 text-xs text-[color:var(--muted-2)]">{{ t('footer.tagline') }}</p>
        <!-- Бейдж Fazier — их условие бесплатного запуска с dofollow-ссылкой (11.11.2026).
             Не убирать, пока листинг жив; размеры заданы, чтобы не было сдвига вёрстки. -->
        <a href="https://fazier.com/launches/www.cutbg.org" target="_blank" rel="noopener" class="mt-5 inline-block">
          <img
            src="https://fazier.com/api/v1//public/badges/launch_badges.svg?badge_type=launched&theme=neutral"
            width="120" height="51" alt="Fazier badge" loading="lazy" decoding="async"
          />
        </a>
      </div>
    </footer>
  </div>
</template>
