<script setup lang="ts">
import { outFileName, errText } from '~/utils/image'
import { decodeImage, encodeCanvas, outputTypeFor, releaseCanvas, scaledNote } from '~/utils/image-canvas'
import { createRunGuard } from '~/utils/run-guard'

const { t } = useI18n()

const originalFile = ref<File | null>(null)
const rot = ref(0) // 0 | 90 | 180 | 270
const flipH = ref(false)
const flipV = ref(false)
const result = ref<{ url: string; w: number; h: number; type: string } | null>(null)
const busy = ref(false)
const error = ref('')
const note = ref('')
const runs = createRunGuard()
let bmp: ImageBitmap | null = null
let outType = 'image/jpeg'

// Кнопки на время рендера не блокируем: два быстрых клика «вправо» должны дать 180°,
// а недорисованный прошлый рендер отбросит токен прогона.
async function render() {
  if (!originalFile.value || !bmp) return
  const stale = runs.start()
  busy.value = true
  error.value = ''
  const c = document.createElement('canvas')
  try {
    const swap = rot.value === 90 || rot.value === 270
    const w = swap ? bmp.height : bmp.width
    const h = swap ? bmp.width : bmp.height
    c.width = w
    c.height = h
    const ctx = c.getContext('2d')!
    ctx.translate(w / 2, h / 2)
    ctx.rotate((rot.value * Math.PI) / 180)
    ctx.scale(flipH.value ? -1 : 1, flipV.value ? -1 : 1)
    ctx.drawImage(bmp, -bmp.width / 2, -bmp.height / 2)
    const blob = await encodeCanvas(c, outType, 0.92)
    if (stale()) return
    if (result.value) URL.revokeObjectURL(result.value.url)
    result.value = { url: URL.createObjectURL(blob), w, h, type: blob.type }
  } catch (err: unknown) {
    if (!stale()) error.value = errText(err, t, 'ui.img.common.errProcess')
  } finally {
    releaseCanvas(c)
    if (!stale()) busy.value = false
  }
}

function rotate(delta: number) {
  rot.value = (rot.value + delta + 360) % 360
  render()
}
function toggleH() {
  flipH.value = !flipH.value
  render()
}
function toggleV() {
  flipV.value = !flipV.value
  render()
}

async function onFile(file: File) {
  const stale = runs.start()
  error.value = ''
  note.value = ''
  rot.value = 0
  flipH.value = false
  flipV.value = false
  // Старый битмап и результат сбрасываем сразу: если новый файл не прочитается,
  // кнопки не должны продолжать крутить предыдущую картинку.
  bmp?.close()
  bmp = null
  originalFile.value = null
  if (result.value) URL.revokeObjectURL(result.value.url)
  result.value = null
  try {
    const d = await decodeImage(file)
    if (stale()) return d.bitmap.close()
    bmp = d.bitmap
    outType = outputTypeFor(file.type, bmp)
    note.value = scaledNote(d, t)
    originalFile.value = file
  } catch (err: unknown) {
    if (!stale()) error.value = errText(err, t, 'ui.img.common.errRead')
    return
  }
  await render()
}

const downloadName = computed(() =>
  result.value ? outFileName(originalFile.value?.name || 'image', '-rotated', result.value.type) : '',
)
</script>

<template>
  <section class="mx-auto max-w-3xl px-4 pt-12">
    <h1 class="text-3xl sm:text-4xl font-semibold tracking-tight">{{ $t('tools.rotate-image.title') }}</h1>
    <p class="mt-3 text-[color:var(--muted)]">
      {{ $t('tools.rotate-image.sub') }}
    </p>

      <DropZone :busy="busy" :has-file="!!originalFile" :cta="t('tools.rotate-image.cta')" :change-label="t('common.changeImage')" :busy-label="t('tools.rotate-image.busy')" @file="onFile">
        <div v-if="originalFile" class="mt-6 flex flex-wrap gap-2 items-center justify-center text-sm">
          <button @click="rotate(-90)" class="inline-flex items-center gap-1.5 rounded-lg border border-[color:var(--border)] px-3 py-1.5 font-medium text-[color:var(--muted)] hover:border-[color:var(--accent)] transition"><Icon name="rotate-ccw" :size="16" :sw="2" /> {{ t('ui.img.rotate.left') }}</button>
          <button @click="rotate(90)" class="inline-flex items-center gap-1.5 rounded-lg border border-[color:var(--border)] px-3 py-1.5 font-medium text-[color:var(--muted)] hover:border-[color:var(--accent)] transition"><Icon name="rotate-cw" :size="16" :sw="2" /> {{ t('ui.img.rotate.right') }}</button>
          <button @click="toggleH" class="inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 font-medium transition" :class="flipH ? 'btn-accent border-[color:var(--accent)]' : 'border-[color:var(--border)] text-[color:var(--muted)] hover:border-[color:var(--accent)]'"><Icon name="flip-h" :size="16" :sw="2" /> {{ t('ui.img.rotate.flipH') }}</button>
          <button @click="toggleV" class="inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 font-medium transition" :class="flipV ? 'btn-accent border-[color:var(--accent)]' : 'border-[color:var(--border)] text-[color:var(--muted)] hover:border-[color:var(--accent)]'"><Icon name="flip-v" :size="16" :sw="2" /> {{ t('ui.img.rotate.flipV') }}</button>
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
          <Icon name="download" :size="18" :sw="2" class="inline-block align-middle mr-0.5" /> {{ t('tools.rotate-image.download') }}
        </a>
      </div>


    <div class="mt-16 text-[color:var(--muted)]">
      <h2 class="text-xl font-bold text-[color:var(--text)]">{{ $t('tools.rotate-image.howH2') }}</h2>
      <p class="mt-2">
        {{ $t('tools.rotate-image.howP') }}
      </p>
      <h2 class="text-xl font-bold text-[color:var(--text)] mt-6">{{ $t('tools.rotate-image.privH2') }}</h2>
      <p class="mt-2">{{ $t('tools.rotate-image.privP') }}</p>
    </div>
  </section>
</template>
