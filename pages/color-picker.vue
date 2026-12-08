<script setup lang="ts">
import { decodeImage, scaledNote } from '~/utils/image-canvas'
import { createRunGuard } from '~/utils/run-guard'
import { errText } from '~/utils/image'

const { t } = useI18n()

const originalFile = ref<File | null>(null)
const imgUrl = ref<string | null>(null)
const canvas = ref<HTMLCanvasElement | null>(null)
const hex = ref('')
const rgb = ref('')
const swatches = ref<string[]>([])
const copied = ref(false)
const error = ref('')
const note = ref('')
const runs = createRunGuard()
let natW = 0
let natH = 0

function toHex(n: number) {
  return n.toString(16).padStart(2, '0')
}

function sampleAt(nx: number, ny: number) {
  const ctx = canvas.value!.getContext('2d', { willReadFrequently: true })!
  const x = Math.min(natW - 1, Math.max(0, Math.round(nx)))
  const y = Math.min(natH - 1, Math.max(0, Math.round(ny)))
  const [r, g, b] = ctx.getImageData(x, y, 1, 1).data
  hex.value = `#${toHex(r)}${toHex(g)}${toHex(b)}`
  rgb.value = `rgb(${r}, ${g}, ${b})`
  if (!swatches.value.includes(hex.value)) {
    swatches.value = [hex.value, ...swatches.value].slice(0, 8)
  }
}

// Клик по недавнему цвету: RGB выводим из HEX, иначе под новым HEX оставалась
// строка RGB от предыдущего пика.
function pickSwatch(h: string) {
  hex.value = h
  const n = parseInt(h.slice(1), 16)
  rgb.value = `rgb(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255})`
}

function onClick(e: MouseEvent) {
  const rect = (e.currentTarget as HTMLElement).getBoundingClientRect()
  sampleAt(((e.clientX - rect.left) / rect.width) * natW, ((e.clientY - rect.top) / rect.height) * natH)
}

async function copy() {
  try {
    await navigator.clipboard.writeText(hex.value)
    copied.value = true
    setTimeout(() => (copied.value = false), 1200)
  } catch {
    // clipboard может быть недоступен — молча игнорируем
  }
}

async function onFile(file: File) {
  const stale = runs.start()
  error.value = ''
  note.value = ''
  swatches.value = []
  hex.value = ''
  rgb.value = ''
  originalFile.value = null
  if (imgUrl.value) URL.revokeObjectURL(imgUrl.value)
  imgUrl.value = null
  try {
    // Палитра с телефона на 48 МП не влезла бы в canvas iOS — пипетке хватает и уменьшенной
    const d = await decodeImage(file)
    if (stale()) return d.bitmap.close()
    natW = d.width
    natH = d.height
    const c = canvas.value!
    c.width = natW
    c.height = natH
    c.getContext('2d', { willReadFrequently: true })!.drawImage(d.bitmap, 0, 0)
    d.bitmap.close()
    note.value = scaledNote(d, t)
    originalFile.value = file
    imgUrl.value = URL.createObjectURL(file)
    sampleAt(natW / 2, natH / 2) // сразу показываем цвет центра
  } catch (err: unknown) {
    if (!stale()) error.value = errText(err, t, 'ui.img.common.errRead')
  }
}
</script>

<template>
  <section class="mx-auto max-w-3xl px-4 pt-12">
    <h1 class="text-3xl sm:text-4xl font-semibold tracking-tight">{{ $t('tools.color-picker.title') }}</h1>
    <p class="mt-3 text-[color:var(--muted)]">
      {{ $t('tools.color-picker.sub') }}
    </p>

      <DropZone :busy="false" :has-file="!!originalFile" :cta="t('tools.color-picker.cta')" :change-label="t('common.changeImage')" @file="onFile">
        <p v-if="note" class="mt-4 text-sm warn">{{ note }}</p>
        <p v-if="error" class="mt-4 text-sm error" role="alert">{{ error }}</p>
      </DropZone>

      <!-- canvas всегда в DOM (скрыт до загрузки), чтобы ref был готов для onFile -->
      <canvas ref="canvas" class="hidden" />

      <div v-show="originalFile" class="mt-8 grid sm:grid-cols-[1fr_auto] gap-6 items-start">
        <img
          v-if="imgUrl" :src="imgUrl" @click="onClick"
          class="w-full rounded-xl border border-[color:var(--border)] cursor-crosshair"
        />
        <div class="sm:w-52">
          <div class="rounded-xl border border-[color:var(--border)] overflow-hidden">
            <div class="h-24" :style="{ background: hex || '#fff' }" />
            <div class="p-3 bg-[color:var(--surface)]">
              <div class="flex items-center justify-between">
                <code class="font-mono font-semibold">{{ hex || '—' }}</code>
                <button
                  v-if="hex" @click="copy"
                  class="text-xs rounded-md bg-[color:var(--text)] px-2 py-1 font-medium text-white transition"
                >{{ copied ? t('ui.img.common.copied') : t('ui.img.common.copy') }}</button>
              </div>
              <code class="mt-1 block font-mono text-xs text-[color:var(--muted)]">{{ rgb }}</code>
            </div>
          </div>

          <div v-if="swatches.length" class="mt-4">
            <p class="text-xs uppercase tracking-wide text-[color:var(--muted-2)] mb-2">{{ t('ui.img.color.recent') }}</p>
            <div class="flex flex-wrap gap-2">
              <button
                v-for="s in swatches" :key="s" :title="s" @click="pickSwatch(s)"
                class="h-7 w-7 rounded-md border border-[color:var(--border)]"
                :style="{ background: s }"
              />
            </div>
          </div>
        </div>
      </div>


    <div class="mt-16 text-[color:var(--muted)]">
      <h2 class="text-xl font-bold text-[color:var(--text)]">{{ $t('tools.color-picker.howH2') }}</h2>
      <p class="mt-2">
        {{ $t('tools.color-picker.howP') }}
      </p>
      <h2 class="text-xl font-bold text-[color:var(--text)] mt-6">{{ $t('tools.color-picker.privH2') }}</h2>
      <p class="mt-2">{{ $t('tools.color-picker.privP') }}</p>
    </div>
  </section>
</template>
