<script setup lang="ts">
import { resizePresets } from '~/utils/presets'
import { fitArea, outFileName, errText } from '~/utils/image'
import { decodeImage, encodeCanvas, outputTypeFor, releaseCanvas } from '~/utils/image-canvas'
import { createRunGuard } from '~/utils/run-guard'

const localePath = useLocalePath()
const { t } = useI18n()
const { resizeName } = usePresetText()

const originalFile = ref<File | null>(null)
const natW = ref(0)
const natH = ref(0)
const width = ref(0)
const height = ref(0)
const lock = ref(true)
const scalePct = ref(100)
const result = ref<{ url: string; size: number; w: number; h: number; type: string } | null>(null)
const busy = ref(false)
const error = ref('')
const note = ref('')
const runs = createRunGuard()
let bmp: ImageBitmap | null = null

function onW() {
  if (lock.value && natW.value) height.value = Math.round((width.value / natW.value) * natH.value)
}
function onH() {
  if (lock.value && natH.value) width.value = Math.round((height.value / natH.value) * natW.value)
}
function onScale() {
  if (!natW.value) return
  width.value = Math.max(1, Math.round((natW.value * scalePct.value) / 100))
  height.value = Math.max(1, Math.round((natH.value * scalePct.value) / 100))
}

function clearResult() {
  if (result.value) URL.revokeObjectURL(result.value.url)
  result.value = null
}

async function resize() {
  if (!originalFile.value || !bmp) return
  error.value = ''
  note.value = ''
  // Пустое поле раньше молча ничего не делало — кнопка «не работала»
  const w = Math.round(Number(width.value))
  const h = Math.round(Number(height.value))
  if (!Number.isFinite(w) || !Number.isFinite(h) || w < 1 || h < 1) {
    error.value = t('ui.img.resize.errMinSize')
    return
  }
  // Больше лимита canvas браузер не нарисует (на iOS — пустая картинка, у нас было
  // голое «Resize failed») — ужимаем с сохранением пропорций и говорим об этом.
  const fit = fitArea(w, h)
  if (fit.scaled) {
    width.value = fit.w
    height.value = fit.h
    note.value = t('ui.img.resize.overLimit', { w, h, fw: fit.w, fh: fit.h })
  }
  const stale = runs.start()
  busy.value = true
  const c = document.createElement('canvas')
  try {
    c.width = fit.w
    c.height = fit.h
    const ctx = c.getContext('2d')!
    ctx.imageSmoothingQuality = 'high'
    ctx.drawImage(bmp, 0, 0, fit.w, fit.h)
    const blob = await encodeCanvas(c, outputTypeFor(originalFile.value.type, bmp), 0.92)
    if (stale()) return
    clearResult()
    result.value = { url: URL.createObjectURL(blob), size: blob.size, w: fit.w, h: fit.h, type: blob.type }
  } catch (err: unknown) {
    if (!stale()) error.value = errText(err, t, 'ui.img.resize.errResize')
  } finally {
    releaseCanvas(c)
    if (!stale()) busy.value = false
  }
}

async function onFile(file: File) {
  const stale = runs.start()
  error.value = ''
  note.value = ''
  clearResult()
  bmp?.close()
  bmp = null
  originalFile.value = null
  natW.value = natH.value = width.value = height.value = 0
  scalePct.value = 100
  try {
    // Без лимита площади: итоговый размер выбирает пользователь, ограничиваем уже его
    const d = await decodeImage(file, { maxArea: Infinity })
    if (stale()) return d.bitmap.close()
    bmp = d.bitmap
    originalFile.value = file
    natW.value = width.value = d.width
    natH.value = height.value = d.height
  } catch (err: unknown) {
    if (!stale()) error.value = errText(err, t, 'ui.img.common.errRead')
  }
}

const downloadName = computed(() =>
  result.value ? outFileName(originalFile.value?.name || 'image', `-${result.value.w}x${result.value.h}`, result.value.type) : '',
)
</script>

<template>
  <section class="mx-auto max-w-3xl px-4 pt-12">
    <h1 class="text-3xl sm:text-4xl font-semibold tracking-tight">{{ $t('tools.resize-image.title') }}</h1>
    <p class="mt-3 text-[color:var(--muted)]">
      {{ $t('tools.resize-image.sub') }}
    </p>

      <DropZone :busy="busy" :has-file="!!originalFile" :cta="t('tools.resize-image.cta')" :change-label="t('common.changeImage')" :busy-label="t('tools.resize-image.busy')" offline @file="onFile">
        <div v-if="originalFile" class="mt-6 flex flex-wrap gap-4 items-center justify-center text-sm">
          <span class="text-[color:var(--muted-2)]">{{ t('ui.img.resize.original', { w: natW, h: natH }) }}</span>
          <label class="flex items-center gap-1">
            {{ t('ui.img.resize.w') }}
            <input type="number" min="1" v-model.number="width" @input="onW"
              class="w-24 rounded border border-[color:var(--border)] px-2 py-1" />
          </label>
          <label class="flex items-center gap-1">
            {{ t('ui.img.resize.h') }}
            <input type="number" min="1" v-model.number="height" @input="onH"
              class="w-24 rounded border border-[color:var(--border)] px-2 py-1" />
          </label>
          <label class="flex items-center gap-1">
            <input type="checkbox" v-model="lock" /> {{ t('ui.img.resize.lockRatio') }}
          </label>
          <label class="flex items-center gap-1">
            {{ t('ui.img.resize.scale') }}
            <input type="number" min="1" max="400" v-model.number="scalePct" @input="onScale"
              class="w-16 rounded border border-[color:var(--border)] px-2 py-1" /> %
          </label>
          <button
            @click="resize" :disabled="busy"
            class="rounded-lg btn-accent px-4 py-1.5 font-semibold transition"
          >
            {{ busy ? '…' : t('ui.img.resize.resize') }}
          </button>
        </div>
        <p v-if="note" class="mt-4 text-sm warn">{{ note }}</p>
        <p v-if="error" class="mt-4 text-sm error" role="alert">{{ error }}</p>
      </DropZone>

      <div v-if="result" class="mt-8 text-center rounded-2xl border border-[color:var(--border)] bg-[color:var(--surface)] p-5">
        <p class="text-[color:var(--muted)] text-sm">{{ result.w }}×{{ result.h }} px</p>
        <img :src="result.url" class="mt-4 max-h-72 mx-auto object-contain rounded-lg" />
        <a
          :href="result.url" :download="downloadName"
          class="inline-block mt-5 rounded-xl btn-accent px-6 py-3 font-semibold transition"
        >
          <Icon name="download" :size="18" :sw="2" class="inline-block align-middle mr-0.5" /> {{ t('tools.resize-image.download') }}
        </a>
      </div>


    <section class="mt-14">
      <h2 class="text-xs font-semibold uppercase tracking-wider text-[color:var(--muted-2)]">{{ t('ui.img.resize.presetsHeading') }}</h2>
      <div class="mt-3 flex flex-wrap gap-2">
        <NuxtLink
          v-for="p in resizePresets" :key="p.slug" :to="localePath(`/resize-image-${p.slug}`)"
          class="rounded-full border border-[color:var(--border)] bg-[color:var(--surface)] px-4 py-1.5 text-sm text-[color:var(--muted)] hover:border-[color:var(--accent)] link-accent transition"
        >{{ resizeName(p) }} · {{ p.w }}×{{ p.h }}</NuxtLink>
      </div>
    </section>

    <div class="mt-16 text-[color:var(--muted)]">
      <h2 class="text-xl font-bold text-[color:var(--text)]">{{ $t('tools.resize-image.howH2') }}</h2>
      <p class="mt-2">
        {{ $t('tools.resize-image.howP') }}
      </p>
      <h2 class="text-xl font-bold text-[color:var(--text)] mt-6">{{ $t('tools.resize-image.privH2') }}</h2>
      <p class="mt-2">{{ $t('tools.resize-image.privP') }}</p>
    </div>
  </section>
</template>
