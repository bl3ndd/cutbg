<script setup lang="ts">
import { fitRatioRect, outFileName, ratioBox, errText } from '~/utils/image'
import { decodeImage, encodeCanvas, outputTypeFor, releaseCanvas, scaledNote } from '~/utils/image-canvas'
import { createRunGuard } from '~/utils/run-guard'

const { t } = useI18n()

const originalFile = ref<File | null>(null)
const imgUrl = ref<string | null>(null)
const natW = ref(0)
const natH = ref(0)
const result = ref<{ url: string; w: number; h: number; type: string } | null>(null)
const busy = ref(false)
const error = ref('')
const note = ref('')
const runs = createRunGuard()
let bmp: ImageBitmap | null = null

// Выделение в долях [0..1] от размера картинки.
const sel = reactive({ x: 0.1, y: 0.1, w: 0.8, h: 0.8 })
const ratio = ref<number | null>(null) // null = свободно
const wrap = ref<HTMLElement | null>(null)

const RATIOS: { label: string; value: number | null }[] = [
  { label: 'Free', value: null }, // подпись в шаблоне — t('ui.img.crop.free')
  { label: '1:1', value: 1 },
  { label: '4:3', value: 4 / 3 },
  { label: '3:2', value: 3 / 2 },
  { label: '16:9', value: 16 / 9 },
]

function clamp(v: number, lo: number, hi: number) {
  return Math.min(hi, Math.max(lo, v))
}

// Подогнать выделение под соотношение сторон в пикселях картинки. Если по текущей
// ширине рамка не влезает по высоте — берём наибольшую влезающую, а не обрезаем
// только высоту (1:1 на 4000×3000 давало 3200×3000).
function applyRatio() {
  if (!ratio.value || !natW.value) return
  const r = fitRatioRect(sel.x * natW.value, sel.y * natH.value, sel.w * natW.value, ratio.value, natW.value, natH.value)
  sel.x = r.x / natW.value
  sel.y = r.y / natH.value
  sel.w = r.w / natW.value
  sel.h = r.h / natH.value
}

function pickRatio(r: number | null) {
  ratio.value = r
  applyRatio()
}

type Drag = { mode: 'move' | 'resize'; px: number; py: number; sx: number; sy: number; sw: number; sh: number }
let drag: Drag | null = null

function frac(e: PointerEvent) {
  const box = wrap.value!.getBoundingClientRect()
  return { fx: clamp((e.clientX - box.left) / box.width, 0, 1), fy: clamp((e.clientY - box.top) / box.height, 0, 1) }
}

function startMove(e: PointerEvent) {
  ;(e.target as HTMLElement).setPointerCapture(e.pointerId)
  const { fx, fy } = frac(e)
  drag = { mode: 'move', px: fx, py: fy, sx: sel.x, sy: sel.y, sw: sel.w, sh: sel.h }
}
function startResize(e: PointerEvent) {
  e.stopPropagation()
  ;(e.target as HTMLElement).setPointerCapture(e.pointerId)
  const { fx, fy } = frac(e)
  drag = { mode: 'resize', px: fx, py: fy, sx: sel.x, sy: sel.y, sw: sel.w, sh: sel.h }
}
function onMove(e: PointerEvent) {
  if (!drag) return
  const { fx, fy } = frac(e)
  const dx = fx - drag.px
  const dy = fy - drag.py
  if (drag.mode === 'move') {
    sel.x = clamp(drag.sx + dx, 0, 1 - drag.sw)
    sel.y = clamp(drag.sy + dy, 0, 1 - drag.sh)
  } else {
    if (ratio.value && natW.value) {
      // ширину режем и правым, и нижним краем сразу — иначе пропорция ломается у края
      const b = ratioBox(sel.x * natW.value, sel.y * natH.value, (drag.sw + dx) * natW.value, ratio.value, natW.value, natH.value, 0.05 * natW.value)
      sel.w = b.w / natW.value
      sel.h = b.h / natH.value
    } else {
      sel.w = clamp(drag.sw + dx, 0.05, 1 - sel.x)
      sel.h = clamp(drag.sh + dy, 0.05, 1 - sel.y)
    }
  }
}
function endDrag() {
  drag = null
}

async function crop() {
  if (!originalFile.value || !natW.value || !bmp) return
  const stale = runs.start()
  busy.value = true
  error.value = ''
  const c = document.createElement('canvas')
  try {
    const sx = Math.round(sel.x * natW.value)
    const sy = Math.round(sel.y * natH.value)
    const sw = Math.max(1, Math.min(natW.value - sx, Math.round(sel.w * natW.value)))
    const sh = Math.max(1, Math.min(natH.value - sy, Math.round(sel.h * natH.value)))
    c.width = sw
    c.height = sh
    c.getContext('2d')!.drawImage(bmp, sx, sy, sw, sh, 0, 0, sw, sh)
    const blob = await encodeCanvas(c, outputTypeFor(originalFile.value.type, bmp), 0.92)
    if (stale()) return
    if (result.value) URL.revokeObjectURL(result.value.url)
    result.value = { url: URL.createObjectURL(blob), w: sw, h: sh, type: blob.type }
  } catch (err: unknown) {
    if (!stale()) error.value = errText(err, t, 'ui.img.crop.errCrop')
  } finally {
    releaseCanvas(c)
    if (!stale()) busy.value = false
  }
}

async function onFile(file: File) {
  const stale = runs.start()
  error.value = ''
  note.value = ''
  if (result.value) URL.revokeObjectURL(result.value.url)
  result.value = null
  bmp?.close()
  bmp = null
  originalFile.value = null
  natW.value = natH.value = 0
  if (imgUrl.value) URL.revokeObjectURL(imgUrl.value)
  imgUrl.value = null
  try {
    const d = await decodeImage(file)
    if (stale()) return d.bitmap.close()
    bmp = d.bitmap
    note.value = scaledNote(d, t)
    natW.value = d.width
    natH.value = d.height
    originalFile.value = file
    imgUrl.value = URL.createObjectURL(file)
  } catch (err: unknown) {
    if (!stale()) error.value = errText(err, t, 'ui.img.common.errRead')
    return
  }
  sel.x = 0.1
  sel.y = 0.1
  sel.w = 0.8
  sel.h = 0.8
  ratio.value = null
}

const downloadName = computed(() =>
  result.value ? outFileName(originalFile.value?.name || 'image', '-cropped', result.value.type) : '',
)
const selPx = computed(() => ({
  w: Math.round(sel.w * natW.value),
  h: Math.round(sel.h * natH.value),
}))
</script>

<template>
  <section class="mx-auto max-w-3xl px-4 pt-12">
    <h1 class="text-3xl sm:text-4xl font-semibold tracking-tight">{{ $t('tools.crop-image.title') }}</h1>
    <p class="mt-3 text-[color:var(--muted)]">
      {{ $t('tools.crop-image.sub') }}
    </p>

      <DropZone :busy="busy" :has-file="!!originalFile" :cta="t('tools.crop-image.cta')" :change-label="t('common.changeImage')" :busy-label="t('tools.crop-image.busy')" @file="onFile">
        <div v-if="originalFile" class="mt-6">
          <div class="flex flex-wrap gap-2 justify-center mb-4">
            <button
              v-for="r in RATIOS" :key="String(r.value)" @click="pickRatio(r.value)" :disabled="busy"
              class="rounded-lg px-3 py-1 text-sm font-medium border transition"
              :class="ratio === r.value ? 'btn-accent border-[color:var(--accent)]' : 'border-[color:var(--border)] text-[color:var(--muted)] hover:border-[color:var(--accent)]'"
            >
              {{ r.value === null ? t('ui.img.crop.free') : r.label }}
            </button>
          </div>

          <div
            ref="wrap"
            class="relative mx-auto select-none touch-none max-w-full w-fit"
            @pointermove="onMove" @pointerup="endDrag" @pointercancel="endDrag"
          >
            <img :src="imgUrl!" class="block max-h-[420px] w-auto max-w-full rounded-lg pointer-events-none" />
            <!-- затемнение вне выделения -->
            <div class="absolute inset-0 rounded-lg" style="box-shadow: none">
              <div
                class="absolute border-2 border-[color:var(--ok)] cursor-move"
                :style="{
                  left: sel.x * 100 + '%',
                  top: sel.y * 100 + '%',
                  width: sel.w * 100 + '%',
                  height: sel.h * 100 + '%',
                  boxShadow: '0 0 0 9999px rgba(0,0,0,0.45)',
                }"
                @pointerdown="startMove"
              >
                <span
                  class="absolute -right-2 -bottom-2 h-4 w-4 rounded-full bg-[color:var(--ok)] border-2 border-[color:var(--surface)] cursor-nwse-resize"
                  @pointerdown="startResize"
                />
              </div>
            </div>
          </div>

          <div class="mt-4 flex flex-wrap gap-4 items-center justify-center text-sm">
            <span class="text-[color:var(--muted-2)]">{{ t('ui.img.crop.selection', { w: selPx.w, h: selPx.h }) }}</span>
            <button
              @click="crop" :disabled="busy"
              class="rounded-lg btn-accent px-5 py-1.5 font-semibold transition"
            >
              {{ busy ? '…' : t('ui.img.crop.crop') }}
            </button>
          </div>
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
          <Icon name="download" :size="18" :sw="2" class="inline-block align-middle mr-0.5" /> {{ t('tools.crop-image.download') }}
        </a>
      </div>


    <div class="mt-16 text-[color:var(--muted)]">
      <h2 class="text-xl font-bold text-[color:var(--text)]">{{ $t('tools.crop-image.howH2') }}</h2>
      <p class="mt-2">
        {{ $t('tools.crop-image.howP') }}
      </p>
      <h2 class="text-xl font-bold text-[color:var(--text)] mt-6">{{ $t('tools.crop-image.privH2') }}</h2>
      <p class="mt-2">{{ $t('tools.crop-image.privP') }}</p>
    </div>
  </section>
</template>
