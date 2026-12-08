<script setup lang="ts">
import { getAlternative } from '~/utils/alternatives'


const route = useRoute()
const { t, locale } = useI18n()
const localePath = useLocalePath()
if (!getAlternative(String(route.params.slug || ''))) throw createError({ statusCode: 404, statusMessage: 'Not found', fatal: true })

const alt = useLocalizedAlternative(() => String(route.params.slug || ''))
const a = computed(() => alt.value!)
const raw = computed(() => getAlternative(String(route.params.slug || '')))

// canonical/hreflang ставит useLocaleHead в app.vue (у каждой локали — свой URL).
useHead(() => ({
  title: `${(locale.value === 'en' && raw.value?.metaTitle) || t('ui.site.alt.metaTitle', { competitor: a.value.competitor })} | cutbg`,
  meta: [
    {
      name: 'description',
      content: (locale.value === 'en' && raw.value?.metaDesc) || t('ui.site.alt.metaDesc', { competitor: a.value.competitor }),
    },
  ],
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: a.value.faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
      }),
    },
  ],
}))
</script>

<template>
  <section v-if="alt" class="mx-auto max-w-3xl px-4 pt-12 pb-8">
    <p class="text-xs font-semibold uppercase tracking-wider text-[color:var(--accent)]">{{ t('ui.site.alt.eyebrow') }}</p>
    <h1 class="mt-2 text-3xl sm:text-4xl font-semibold tracking-tight">{{ t('ui.site.alt.h1', { competitor: a.competitor }) }}</h1>
    <p v-if="a.introClosed" class="mt-4 text-[color:var(--muted)] leading-relaxed">
      <!-- Оба варианта в HTML, лишний прячет CSS по дате (REMOVE_BG_CLOSE_AT) — без пересборки. -->
      <span class="rbg-open">{{ a.intro }}</span><span class="rbg-closed">{{ a.introClosed }}</span>
    </p>
    <p v-else class="mt-4 text-[color:var(--muted)] leading-relaxed">{{ a.intro }}</p>

    <div class="mt-6">
      <NuxtLink
        :to="localePath(`/${a.tool}`)"
        class="inline-flex items-center gap-2 rounded-xl btn-accent px-6 py-3 font-semibold transition"
      >
        {{ t('ui.site.alt.tryFree', { tool: a.toolLabel }) }} <Icon name="arrow-right" :size="17" :sw="2.2" />
      </NuxtLink>
    </div>

    <!-- Сравнение -->
    <h2 class="mt-12 text-xl font-bold text-[color:var(--text)]">{{ t('ui.site.alt.vs', { competitor: a.competitor }) }}</h2>
    <div class="mt-4 overflow-x-auto rounded-2xl border border-[color:var(--border)]">
      <table class="w-full text-sm">
        <thead>
          <tr class="bg-[color:var(--surface-2)] text-left">
            <th class="p-3 font-semibold"></th>
            <th class="p-3 font-semibold text-[color:var(--accent)]">cutbg</th>
            <th class="p-3 font-semibold text-[color:var(--muted)]">
              <template v-if="a.competitorClosed"><span class="rbg-open">{{ a.competitor }}</span><span class="rbg-closed">{{ a.competitorClosed }}</span></template>
              <template v-else>{{ a.competitor }}</template>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(row, i) in a.rows" :key="i" class="border-t border-[color:var(--border)]">
            <td class="p-3 text-[color:var(--muted)]">{{ row.label }}</td>
            <td class="p-3 font-medium text-[color:var(--text)]">
              <Icon v-if="row.good" name="check" :size="15" :sw="2.4" class="inline-block align-middle mr-1 text-[color:var(--ok)]" />{{ row.cutbg }}
            </td>
            <td class="p-3 text-[color:var(--muted)]">
              <template v-if="row.themClosed"><span class="rbg-open">{{ row.them }}</span><span class="rbg-closed">{{ row.themClosed }}</span></template>
              <template v-else>{{ row.them }}</template>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Почему мы -->
    <h2 class="mt-12 text-xl font-bold text-[color:var(--text)]">{{ t('ui.site.alt.whyTitle') }}</h2>
    <ul class="mt-4 space-y-2">
      <li v-for="(w, i) in a.whyUs" :key="i" class="flex items-start gap-2 text-[color:var(--muted)]">
        <Icon name="check" :size="16" :sw="2.4" class="mt-0.5 shrink-0 text-[color:var(--ok)]" />{{ w }}
      </li>
    </ul>

    <!-- Честно -->
    <h2 class="mt-10 text-xl font-bold text-[color:var(--text)]">{{ t('ui.site.alt.theyWinTitle', { competitor: a.competitor }) }}</h2>
    <p class="mt-3 text-[color:var(--muted)] leading-relaxed">{{ a.theyWin }}</p>

    <div class="mt-8 rounded-2xl border border-[color:var(--border)] bg-[color:var(--surface)] p-6 text-center">
      <p class="font-semibold text-[color:var(--text)]">{{ t('ui.site.alt.ready') }}</p>
      <NuxtLink
        :to="localePath(`/${a.tool}`)"
        class="inline-flex items-center gap-2 mt-4 rounded-xl btn-accent px-6 py-3 font-semibold transition"
      >
        {{ t('ui.site.alt.open', { tool: a.toolLabel }) }} <Icon name="arrow-right" :size="17" :sw="2.2" />
      </NuxtLink>
    </div>

    <!-- FAQ -->
    <h2 class="mt-12 text-xl font-bold text-[color:var(--text)]">{{ t('ui.site.alt.faq') }}</h2>
    <div class="mt-4 space-y-5">
      <div v-for="(f, i) in a.faq" :key="i">
        <p class="font-semibold text-[color:var(--text)]">{{ f.q }}</p>
        <p class="mt-1 text-[color:var(--muted)] leading-relaxed">{{ f.a }}</p>
      </div>
    </div>

    <p class="mt-12 text-xs text-[color:var(--muted)] leading-relaxed">{{ a.notice }}</p>
  </section>
</template>
