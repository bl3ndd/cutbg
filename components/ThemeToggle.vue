<script setup lang="ts">
const { t } = useI18n()
const theme = ref<'light' | 'dark'>('light')

onMounted(() => {
  theme.value = (document.documentElement.dataset.theme as 'light' | 'dark') || 'light'
})

function toggle() {
  const next = theme.value === 'dark' ? 'light' : 'dark'
  theme.value = next
  document.documentElement.dataset.theme = next
  try {
    localStorage.setItem('theme', next)
  } catch {
    /* приватный режим — просто не запоминаем */
  }
}
</script>

<template>
  <button
    type="button"
    @click="toggle"
    :aria-label="theme === 'dark' ? t('ui.site.theme.toLight') : t('ui.site.theme.toDark')"
    class="grid place-items-center w-9 h-9 rounded-lg text-[color:var(--muted)] hover:text-[color:var(--text)] hover:bg-[color:var(--surface-2)] transition-colors"
  >
    <Icon :name="theme === 'dark' ? 'sun' : 'moon'" :size="18" :sw="2" />
  </button>
</template>
