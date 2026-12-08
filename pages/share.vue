<script setup lang="ts">
import { LAST_LOCALE_KEY, isImage, pickLocale, toolsForShared } from '~/utils/share'

// Сюда приводит «Поделиться → cutbg» из галереи (public/sw-share.js кладёт файлы
// в Cache Storage и редиректит на /share). Страница служебная: не индексируем,
// в sitemap её нет (nuxt.config.ts → sitemap.exclude).
const { t, locale, locales } = useI18n()
const localePath = useLocalePath()
const track = useTrack()
const tools = useLocalizedTools()

useHead(() => ({
  title: t('pwa.share.title'),
  meta: [{ name: 'robots', content: 'noindex, nofollow' }],
}))

type Item = { name: string; size: number; url: string | null }
const items = ref<Item[]>([])
const groups = ref<{ images: string[]; pdfs: string[] }>({ images: [], pdfs: [] })
const loaded = ref(false)

const toolOf = (slug: string) => tools.value.find((tv) => tv.slug === slug)
const toolLink = (slug: string) => ({ path: localePath(`/${slug}`), query: { shared: '1' } })
const kb = (n: number) => (n >= 1048576 ? `${(n / 1048576).toFixed(1)} MB` : `${Math.max(1, Math.round(n / 1024))} KB`)

onMounted(async () => {
  // SW не знает язык человека и шлёт на /share без префикса — уезжаем на его локаль:
  // сначала язык, на котором он последний раз пользовался сайтом (пишет layout),
  // потом язык браузера. Кука i18n_redirected для этого не годится: модуль пишет
  // в неё результат автоопределения на корне, а не язык, которым человек пользуется.
  if (locale.value === 'en') {
    const codes = locales.value.map((l) => (typeof l === 'string' ? l : l.code))
    let last = ''
    try {
      last = localStorage.getItem(LAST_LOCALE_KEY) || ''
    } catch {
      /* приватный режим */
    }
    const want = pickLocale([last, ...(navigator.languages || [navigator.language])].filter(Boolean), codes)
    if (want !== 'en') {
      // Полной перезагрузкой: navigateTo из onMounted во время гидрации роутер
      // молча отменял. Файлы лежат в Cache Storage — переживут.
      const q = currentSearchParams().toString()
      location.replace(localePath('/share', want as typeof locale.value) + (q ? `?${q}` : ''))
      return
    }
  }
  const files = await readSharedFiles()
  // HEIC Chrome не покажет — для него иконка вместо превью (onerror ниже).
  items.value = files.map((f) => ({ name: f.name, size: f.size, url: isImage(f) ? URL.createObjectURL(f) : null }))
  groups.value = toolsForShared(files)
  loaded.value = true
  track('share_received', { count: files.length })
})
onBeforeUnmount(() => items.value.forEach((it) => it.url && URL.revokeObjectURL(it.url)))
</script>

<template>
  <section class="mx-auto max-w-3xl px-4 pt-12">
    <h1 class="text-3xl sm:text-4xl font-semibold tracking-tight">{{ t('pwa.share.title') }}</h1>

    <p v-if="loaded && !items.length" class="mt-6 text-[color:var(--muted)]">
      {{ t('pwa.share.none') }}
      <NuxtLink :to="localePath('/')" class="text-[color:var(--accent)] font-medium">{{ t('ui.site.browseAll') }} →</NuxtLink>
    </p>

    <template v-if="items.length">
      <p class="mt-3 text-[color:var(--muted)]" data-testid="share-count">
        {{ t('pwa.share.received', { n: items.length }) }}
      </p>
      <ul class="mt-6 flex flex-wrap gap-3" data-testid="share-files">
        <li
          v-for="(it, i) in items" :key="i"
          class="w-24 flex flex-col items-center gap-1.5 text-center"
        >
          <span class="grid place-items-center w-24 h-24 rounded-xl overflow-hidden border border-[color:var(--border)] canvas-grid text-[color:var(--muted)]">
            <img v-if="it.url" :src="it.url" :alt="it.name" class="w-full h-full object-cover" @error="it.url = null" />
            <Icon v-else :name="it.name.toLowerCase().endsWith('.pdf') ? 'image-to-pdf' : 'image'" :size="30" />
          </span>
          <span class="w-full truncate text-xs text-[color:var(--muted)]">{{ it.name }}</span>
          <span class="mono text-[11px] text-[color:var(--muted-2)]">{{ kb(it.size) }}</span>
        </li>
      </ul>

      <template v-for="g in (['images', 'pdfs'] as const)" :key="g">
        <div v-if="groups[g].length" class="mt-10">
          <h2 class="eyebrow">
            {{ t(`pwa.share.${g}`) }}
          </h2>
          <div class="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-3">
            <NuxtLink
              v-for="slug in groups[g]" :key="slug"
              :to="toolLink(slug)"
              class="group flex items-center gap-3 rounded-lg border border-[color:var(--border)] bg-[color:var(--surface)] p-4 transition-colors hover:border-[color:var(--accent)]"
            >
              <ToolIcon :slug="slug" :tile="44" :radius="13" :size="22" />
              <span class="font-semibold text-[color:var(--text)]">{{ toolOf(slug)?.title }}</span>
              <Icon name="arrow-right" :size="18" :sw="2" class="ml-auto text-[color:var(--muted-2)] group-hover:text-[color:var(--accent)]" />
            </NuxtLink>
          </div>
        </div>
      </template>
    </template>
  </section>
</template>
