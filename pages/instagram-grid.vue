<script setup lang="ts">
import { extForMime, errText, I18nError } from '~/utils/image'
import { decodeImage, encodeCanvas, outputTypeFor, releaseCanvas, scaledNote } from '~/utils/image-canvas'
import { createRunGuard } from '~/utils/run-guard'

const { t } = useI18n()

const file = ref<File | null>(null)
const bmp = shallowRef<ImageBitmap | null>(null)
const rows = ref(3)
const cols = ref(3)
const cropFit = ref(true)
const busy = ref(false)
const error = ref('')
const note = ref('')
const zipUrl = ref<string | null>(null)
const preview = ref<HTMLCanvasElement | null>(null)
const runs = createRunGuard()

// Пустое/дробное поле давало деление на ноль и NaN-плитки
const R = computed(() => Math.min(6, Math.max(1, Math.round(Number(rows.value)) || 1)))
const C = computed(() => Math.min(6, Math.max(1, Math.round(Number(cols.value)) || 1)))

function clearOut() {
  if (zipUrl.value) URL.revokeObjectURL(zipUrl.value)
  zipUrl.value = null
}

// Область источника после (опционального) cover-кропа под сетку cols:rows.
function sourceRect() {
  const img = bmp.value!
  if (!cropFit.value) return { sx: 0, sy: 0, sw: img.width, sh: img.height }
  const target = C.value / R.value
  const src = img.width / img.height
  let sw = img.width
  let sh = img.height
  if (src > target) sw = Math.round(img.height * target)
  else sh = Math.round(img.width / target)
  return { sx: Math.round((img.width - sw) / 2), sy: Math.round((img.height - sh) / 2), sw, sh }
}

// Превью рисуем ровно из той области, что пойдёт в плитки — раньше показывалась
// вся картинка, хотя «Crop to fit» резал края.
function renderPreview() {
  const c = preview.value
  if (!c || !bmp.value) return
  const { sx, sy, sw, sh } = sourceRect()
  const s = Math.min(1, 640 / Math.max(sw, sh))
  c.width = Math.max(1, Math.round(sw * s))
  c.height = Math.max(1, Math.round(sh * s))
  const ctx = c.getContext('2d')!
  ctx.imageSmoothingQuality = 'high'
  ctx.drawImage(bmp.value, sx, sy, sw, sh, 0, 0, c.width, c.height)
}

// Сменили сетку — старый zip уже не про то, что на экране
watch([R, C, cropFit], () => {
  runs.cancel()
  busy.value = false
  clearOut()
  renderPreview()
})

async function build() {
  if (!bmp.value || !file.value) return
  const stale = runs.start()
  busy.value = true
  error.value = ''
  clearOut()
  try {
    const { sx, sy, sw, sh } = sourceRect()
    const rs = R.value
    const cs = C.value
    const tw = Math.floor(sw / cs)
    const th = Math.floor(sh / rs)
    if (tw < 1 || th < 1) throw new I18nError('The image is too small for this many tiles.', 'ui.img.grid.errTooSmall')
    const type = outputTypeFor(file.value.type, bmp.value)
    const JSZip = (await import('jszip')).default
    const zip = new JSZip()
    for (let r = 0; r < rs; r++) {
      for (let c = 0; c < cs; c++) {
        const canvas = document.createElement('canvas')
        canvas.width = tw
        canvas.height = th
        canvas.getContext('2d')!.drawImage(bmp.value!, sx + c * tw, sy + r * th, tw, th, 0, 0, tw, th)
        // Плитка не закодировалась — ошибка на весь zip: сетка с дыркой хуже, чем никакая
        const blob = await encodeCanvas(canvas, type, 0.92)
        releaseCanvas(canvas)
        if (stale()) return
        zip.file(`tile-r${r + 1}-c${c + 1}.${extForMime(blob.type)}`, blob)
      }
    }
    const zb = await zip.generateAsync({ type: 'blob' })
    if (stale()) return
    zipUrl.value = URL.createObjectURL(zb)
  } catch (err: unknown) {
    if (!stale()) error.value = errText(err, t, 'ui.img.grid.errSplit')
  } finally {
    if (!stale()) busy.value = false
  }
}

async function onFile(f: File) {
  const stale = runs.start()
  busy.value = false
  clearOut()
  error.value = ''
  note.value = ''
  bmp.value?.close()
  bmp.value = null
  file.value = null
  try {
    const d = await decodeImage(f)
    if (stale()) return d.bitmap.close()
    bmp.value = d.bitmap
    note.value = scaledNote(d, t)
    file.value = f
  } catch (err: unknown) {
    if (!stale()) error.value = errText(err, t, 'ui.img.common.errRead')
    return
  }
  await nextTick()
  renderPreview()
}

const cells = computed(() => Array.from({ length: R.value * C.value }))
</script>

<template>
  <section class="mx-auto max-w-3xl px-4 pt-12">
    <h1 class="text-3xl sm:text-4xl font-semibold tracking-tight">{{ t('tools.instagram-grid.title') }}</h1>
    <p class="mt-3 text-[color:var(--muted)]">{{ t('tools.instagram-grid.sub') }}</p>

      <DropZone :busy="busy" :has-file="!!file" :cta="t('ui.img.common.chooseImage')" :change-label="t('common.changeImage')" :busy-label="t('ui.img.grid.slicing')" @file="onFile">
        <div v-if="file" class="mt-6 flex flex-wrap gap-4 items-center justify-center text-sm">
          <label class="flex items-center gap-1">
            {{ t('ui.img.grid.rows') }}
            <input type="number" min="1" max="6" v-model.number="rows" :disabled="busy" class="w-16 rounded border border-[color:var(--border)] bg-transparent px-2 py-1" />
          </label>
          <label class="flex items-center gap-1">
            {{ t('ui.img.grid.columns') }}
            <input type="number" min="1" max="6" v-model.number="cols" :disabled="busy" class="w-16 rounded border border-[color:var(--border)] bg-transparent px-2 py-1" />
          </label>
          <label class="flex items-center gap-1">
            <input type="checkbox" v-model="cropFit" :disabled="busy" /> {{ t('ui.img.grid.cropFit') }}
          </label>
          <button @click="build" :disabled="busy" class="rounded-lg btn-accent px-5 py-1.5 font-semibold transition disabled:opacity-50">
            {{ busy ? '…' : t('ui.img.grid.split') }}
          </button>
        </div>

        <div v-if="file" class="mt-5 relative mx-auto w-fit max-w-full">
          <canvas ref="preview" class="max-h-72 max-w-full w-auto h-auto rounded-lg block" />
          <div class="pointer-events-none absolute inset-0 grid" :style="{ gridTemplateColumns: `repeat(${C},1fr)`, gridTemplateRows: `repeat(${R},1fr)` }">
            <div v-for="(_, i) in cells" :key="i" class="border border-white/70 mix-blend-difference" />
          </div>
        </div>
        <p v-if="note" class="mt-4 text-sm warn">{{ note }}</p>
        <p v-if="error" class="mt-4 text-sm error" role="alert">{{ error }}</p>
      </DropZone>

      <div v-if="zipUrl" class="mt-8 text-center rounded-2xl border border-[color:var(--border)] bg-[color:var(--surface)] p-5">
        <p class="text-[color:var(--muted)] text-sm">{{ t('ui.img.grid.ready', { n: R * C }) }}</p>
        <a :href="zipUrl" download="grid.zip" class="inline-block mt-4 rounded-xl btn-accent px-6 py-3 font-semibold transition">
          <Icon name="download" :size="18" :sw="2" class="inline-block align-middle mr-0.5" /> {{ t('common.downloadZip') }}
        </a>
      </div>

    <div class="mt-16 text-[color:var(--muted)]">
      <h2 class="text-xl font-bold text-[color:var(--text)]">{{ t('tools.instagram-grid.howH2') }}</h2>
      <p class="mt-2">{{ t('tools.instagram-grid.howP') }}</p>
      <h2 class="text-xl font-bold text-[color:var(--text)] mt-6">{{ t('tools.instagram-grid.privH2') }}</h2>
      <p class="mt-2">{{ t('tools.instagram-grid.privP') }}</p>
    </div>
  </section>
</template>
