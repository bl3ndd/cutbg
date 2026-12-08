<script setup lang="ts">
// Карточка «открыть тул» в статье блога: статья объясняет, тул/пресет делает.
defineProps<{ label: string; to: string; icon: string }>()
const { t } = useI18n()
</script>

<template>
  <NuxtLink
    :to="to"
    data-testid="blog-cta"
    class="group flex items-center gap-4 rounded-lg border border-[color:var(--border)] bg-[color:var(--surface)] p-4 transition-colors hover:border-[color:var(--accent)]"
  >
    <ToolIcon :slug="icon" :tile="44" :radius="13" :size="22" />
    <span class="min-w-0 flex-1">
      <span class="block font-semibold text-[color:var(--text)]">{{ label }}</span>
      <span class="block text-sm text-[color:var(--muted)]">{{ t('blog.ctaSub') }}</span>
    </span>
    <Icon name="arrow-right" :size="20" :sw="2.2" class="sm:hidden shrink-0 text-[color:var(--accent)]" />
    <span class="hidden sm:inline-flex shrink-0 items-center gap-1.5 btn-accent rounded-lg px-4 py-2 text-sm font-semibold">
      {{ t('blog.ctaButton') }} <Icon name="arrow-right" :size="15" :sw="2.2" />
    </span>
  </NuxtLink>
</template>
