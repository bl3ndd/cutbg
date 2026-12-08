<script setup lang="ts">
import { FEATURED_COMPRESS, FEATURED_RESIZE, getCompressPreset, getResizePreset } from '~/utils/presets'

// Витрина пресетов на главной: самая сильная внутренняя ссылка толкает то, что
// уже почти в топе. Списки и их источник — в utils/presets.ts.
const COMPRESS = FEATURED_COMPRESS
const RESIZE = FEATURED_RESIZE

const { t } = useI18n()
const localePath = useLocalePath()
const { compressParams, resizeParams } = usePresetText()

const compress = COMPRESS.map(getCompressPreset).filter(Boolean).map((p) => ({
  to: localePath(`/compress-image-to-${p!.slug}`),
  label: t('presetCompress.h1', compressParams(p!)),
}))
const resize = RESIZE.map(getResizePreset).filter(Boolean).map((p) => ({
  to: localePath(`/resize-image-${p!.slug}`),
  label: t('presetResize.h1', resizeParams(p!)),
}))
</script>

<template>
  <section>
    <h2 class="eyebrow mb-3 flex items-center gap-3">
      {{ t('home.popularTitle') }}
      <span class="h-px flex-1 bg-[color:var(--border)]" />
    </h2>
    <div class="grid gap-2 sm:grid-cols-2">
      <ul v-for="(list, i) in [compress, resize]" :key="i" class="flex flex-wrap content-start gap-2">
        <li v-for="p in list" :key="p.to">
          <NuxtLink
            :to="p.to"
            class="mono inline-block rounded-md border border-[color:var(--border)] bg-[color:var(--surface)] px-2.5 py-1 text-[12.5px] text-[color:var(--muted)] transition-colors hover:border-[color:var(--accent)] hover:text-[color:var(--accent)]"
          >{{ p.label }}</NuxtLink>
        </li>
      </ul>
    </div>
  </section>
</template>
