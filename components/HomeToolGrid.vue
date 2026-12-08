<script setup lang="ts">
import { categories } from '~/utils/tools'

// Сетка всех тулов на главной. Вынесена в компонент ради ленивой гидрации: на мобильном
// она ниже первого экрана, а оживление ~30 карточек давало главной ~1,5 с TBT
// (Lighthouse). Ссылки работают и до гидрации — это обычные <a>.
const { t } = useI18n()
const localePath = useLocalePath()
const tools = useLocalizedTools()

// Тулы, сгруппированные по категориям (в порядке реестра), с локализованными title/desc.
const grouped = computed(() => {
  const bySlug = Object.fromEntries(tools.value.map((tool) => [tool.slug, tool]))
  return categories.map((c) => ({ key: c.key, items: c.slugs.map((s) => bySlug[s]).filter(Boolean) }))
})
</script>

<template>
  <div class="space-y-9">
    <!-- Цвет полки и её счётчик — это информация, а не декор. -->
    <section v-for="group in grouped" :key="group.key">
      <h2 class="eyebrow flex items-center gap-3" :style="{ color: `var(--cat-${group.key})` }">
        {{ t('categories.' + group.key) }}
        <span class="h-px flex-1 bg-[color:var(--border)]" />
        <span class="tabular-nums">{{ group.items.length }}</span>
      </h2>
      <div class="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2">
        <NuxtLink
          v-for="tool in group.items"
          :key="tool.slug"
          :to="localePath(`/${tool.slug}`)"
          class="group flex items-start gap-3.5 rounded-lg border border-[color:var(--border)] bg-[color:var(--surface)] p-3.5 transition-colors hover:border-[color:var(--accent)]"
        >
          <ToolIcon :slug="tool.slug" :tile="40" :radius="9" :size="21" />
          <div class="min-w-0">
            <h3 class="font-semibold text-[15px] leading-snug flex items-center gap-2">
              {{ tool.title }}
              <span v-if="tool.status === 'soon'" class="eyebrow">{{ t('ui.site.soon.badge') }}</span>
            </h3>
            <p class="mt-0.5 text-[13px] leading-snug text-[color:var(--muted)]">{{ tool.description }}</p>
          </div>
        </NuxtLink>
      </div>
    </section>
  </div>
</template>
