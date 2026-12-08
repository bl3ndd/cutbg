<script setup lang="ts">
const { locale, locales, t } = useI18n()
const current = computed(() => (locales.value as { code: string; name?: string }[]).find((l) => l.code === locale.value))
const switchLocalePath = useSwitchLocalePath()

function onChange(e: Event) {
  const code = (e.target as HTMLSelectElement).value
  const path = switchLocalePath(code)
  if (path) navigateTo(path)
}
</script>

<template>
  <!-- Видимая плашка + прозрачный нативный select поверх: на телефоне в шапке
       только код (ID, EN) — полное «Bahasa Indonesia» обрезалось в «Bahasa In…»,
       а тап открывает обычный системный список со всеми названиями. -->
  <label
    class="relative inline-flex items-center gap-1 rounded-lg border border-[color:var(--border)] bg-[color:var(--surface)] text-[color:var(--muted)] text-sm font-medium pl-2.5 pr-2 py-1.5 cursor-pointer hover:border-[color:var(--accent)] transition"
  >
    <span class="sm:hidden uppercase">{{ locale }}</span>
    <span class="hidden sm:inline">{{ current?.name }}</span>
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
    <select
      :value="locale"
      @change="onChange"
      :aria-label="t('ui.site.language')"
      class="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
    >
      <option v-for="l in locales" :key="l.code" :value="l.code">{{ l.name }}</option>
    </select>
  </label>
</template>
