<script setup lang="ts">
import { categoryOf } from '~/utils/tools'

// Плашка инструмента. Цвет — от категории, а не от тула: по нему на главной
// видно, что «сжать PDF» и «склеить PDF» из одной полки.
const props = withDefaults(
  defineProps<{ slug: string; tile?: number; radius?: number; size?: number }>(),
  { tile: 44, radius: 9, size: 22 },
)

const color = computed(() => `var(--cat-${categoryOf(props.slug)})`)
</script>

<template>
  <span
    class="grid place-items-center shrink-0 border"
    :style="{
      width: tile + 'px',
      height: tile + 'px',
      borderRadius: radius + 'px',
      color,
      borderColor: `color-mix(in srgb, ${color} 24%, transparent)`,
      background: `color-mix(in srgb, ${color} 9%, var(--surface))`,
    }"
  >
    <Icon :name="slug" :size="size" :sw="1.8" />
  </span>
</template>
