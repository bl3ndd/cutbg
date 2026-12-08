<script setup lang="ts">
import { ICONS } from '~/utils/icons'

const props = withDefaults(
  defineProps<{ name: string; size?: number | string; sw?: number | string }>(),
  { size: 24, sw: 1.8 },
)
const inner = computed(() => ICONS[props.name] ?? '')
</script>

<template>
  <svg
    :width="size" :height="size" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" :stroke-width="sw" stroke-linecap="round" stroke-linejoin="round"
    aria-hidden="true" v-html="inner"
  />
</template>
