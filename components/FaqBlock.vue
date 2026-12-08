<script setup lang="ts">
defineProps<{ items: { q: string; a: string }[] }>()
const { t } = useI18n()
</script>

<template>
  <section class="mx-auto max-w-3xl px-4 mt-14">
    <h2 class="text-xl font-bold text-[color:var(--text)]">{{ t('faqHeading') }}</h2>
    <dl class="mt-4 divide-y divide-[color:var(--border)] rounded-2xl border border-[color:var(--border)] bg-[color:var(--surface)]">
      <div v-for="(f, i) in items" :key="i" class="p-5">
        <dt class="font-semibold text-[color:var(--text)]">{{ f.q }}</dt>
        <dd class="mt-1 text-[color:var(--muted)]">{{ f.a }}</dd>
      </div>
    </dl>
  </section>
</template>
