<script setup lang="ts">
import { outFileName, errText } from '~/utils/image'
import { decodeImage, encodeCanvas, outputTypeFor, releaseCanvas, scaledNote } from '~/utils/image-canvas'
import { createRunGuard } from '~/utils/run-guard'

const { t } = useI18n()

const originalFile = ref<File | null>(null)
const imgUrl = ref<string | null>(null)
const result = ref<{ url: string; type: string } | null>(null)
const busy = ref(false)
const error = ref('')
const note = ref('')
const runs = createRunGuard()
let bmp: ImageBitmap | null = null
const mode = ref<'pixelate' | 'blur'>('pixelate')
const intensity = ref(14)
const wrap = ref<HTMLElement | null>(null)

const sel = reactive({ x: 0.3, y: 0.3, w: 0.4, h: 0.4 })
const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v))

type Drag = { mode: 'move' | 'resize'; px: number; py: number; sx: number; sy: number; sw: number; sh: number }
let drag: Drag | null = null
function frac(e: PointerEvent) {
  const b = wrap.value!.getBoundingClientRect()
  return { fx: clamp((e.clientX - b.left) / b.width, 0, 1), fy: clamp((e.clientY - b.top) / b.height, 0, 1) }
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
    sel.w = clamp(drag.sw + dx, 0.05, 1 - sel.x)
    sel.h = clamp(drag.sh + dy, 0.05, 1 - sel.y)
  }
}
const endDrag = () => (drag = null)

// ctx.filter до Safari 18 не существует: присваивание молча игнорируется и «размытие»
// отдавало исходник как есть — утечка того, что человек хотел скрыть. Проверяем по факту.
let filterOk: boolean | null = null
function canFilter(): boolean {
  if (filterOk !== null) return filterOk
  try {
    const c = document.createElement('canvas')
    c.width = c.height = 9
    const ctx = c.getContext('2d', { willReadFrequently: true })!
    ctx.filter = 'blur(2px)'
    ctx.fillRect(4, 4, 1, 1)
    // без фильтра соседний пиксель остался бы пустым
    filterOk = ctx.getImageData(2, 4, 1, 1).data[3] > 0
  } catch {
    filterOk = false
  }
  return filterOk
}

/**
 * Размытие без ctx.filter: ужимаем область ступенями вдвое, затем растягиваем обратно
 * со сглаживанием. Мелкие детали (текст, лица) при этом уничтожаются физически —
 * их больше нет в пикселях, а не просто «замазаны».
 */
function softBlur(src: HTMLCanvasElement, radius: number): HTMLCanvasElement {
  const w = src.width
  const h = src.height
  const tw = Math.max(1, Math.round(w / radius))
  const th = Math.max(1, Math.round(h / radius))
  let cur: HTMLCanvasElement = src
  let cw = w
  let ch = h
  const tmp: HTMLCanvasElement[] = []
  while (cw > tw || ch > th) {
    cw = Math.max(tw, Math.ceil(cw / 2))
    ch = Math.max(th, Math.ceil(ch / 2))
    const n = document.createElement('canvas')
    n.width = cw
    n.height = ch
    const nctx = n.getContext('2d')!
    nctx.imageSmoothingQuality = 'high'
    nctx.drawImage(cur, 0, 0, cw, ch)
    tmp.push(n)
    cur = n
  }
  const out = document.createElement('canvas')
  out.width = w
  out.height = h
  const octx = out.getContext('2d')!
  octx.imageSmoothingQuality = 'high'
  octx.drawImage(cur, 0, 0, w, h)
  tmp.forEach(releaseCanvas)
  return out
}

/**
 * Размыть область с запасом по краям и обрезать по самой области: иначе блюр
 * подтягивал прозрачность из-за границы и края выделения просвечивали оригиналом.
 */
function blurRegion(c: HTMLCanvasElement, rx: number, ry: number, rw: number, rh: number, radius: number) {
  const ctx = c.getContext('2d')!
  const pad = Math.ceil(radius * 3)
  const px = Math.max(0, rx - pad)
  const py = Math.max(0, ry - pad)
  const pw = Math.min(c.width, rx + rw + pad) - px
  const ph = Math.min(c.height, ry + rh + pad) - py
  const region = document.createElement('canvas')
  region.width = pw
  region.height = ph
  region.getContext('2d')!.drawImage(c, px, py, pw, ph, 0, 0, pw, ph)
  ctx.save()
  ctx.beginPath()
  ctx.rect(rx, ry, rw, rh)
  ctx.clip()
  // Базовый слой — ручное размытие: оно непрозрачное до самых краёв картинки, так что
  // даже у границы кадра (куда фильтр тянет пустоту) оригинал не просвечивает.
  const base = softBlur(region, radius)
  ctx.drawImage(base, px, py)
  releaseCanvas(base)
  if (canFilter()) {
    // Поверх — настоящий гауссов блюр, он красивее
    const fx = document.createElement('canvas')
    fx.width = pw
    fx.height = ph
    const fctx = fx.getContext('2d')!
    fctx.filter = `blur(${radius}px)`
    fctx.drawImage(region, 0, 0)
    ctx.drawImage(fx, px, py)
    releaseCanvas(fx)
  }
  ctx.restore()
  releaseCanvas(region)
}

async function apply() {
  if (!originalFile.value || !bmp) return
  const stale = runs.start()
  busy.value = true
  error.value = ''
  const c = document.createElement('canvas')
  try {
    c.width = bmp.width
    c.height = bmp.height
    const ctx = c.getContext('2d')!
    ctx.drawImage(bmp, 0, 0)
    const rx = Math.round(sel.x * bmp.width)
    const ry = Math.round(sel.y * bmp.height)
    const rw = Math.max(1, Math.round(sel.w * bmp.width))
    const rh = Math.max(1, Math.round(sel.h * bmp.height))
    if (mode.value === 'pixelate') {
      const tw = Math.max(1, Math.round(rw / intensity.value))
      const th = Math.max(1, Math.round(rh / intensity.value))
      const tmp = document.createElement('canvas')
      tmp.width = tw
      tmp.height = th
      tmp.getContext('2d')!.drawImage(c, rx, ry, rw, rh, 0, 0, tw, th)
      ctx.imageSmoothingEnabled = false
      ctx.drawImage(tmp, 0, 0, tw, th, rx, ry, rw, rh)
      ctx.imageSmoothingEnabled = true
      releaseCanvas(tmp)
    } else {
      blurRegion(c, rx, ry, rw, rh, intensity.value)
    }
    const blob = await encodeCanvas(c, outputTypeFor(originalFile.value.type, bmp), 0.92)
    if (stale()) return
    if (result.value) URL.revokeObjectURL(result.value.url)
    result.value = { url: URL.createObjectURL(blob), type: blob.type }
  } catch (e: unknown) {
    if (!stale()) error.value = errText(e, t, 'ui.img.common.errProcess')
  } finally {
    releaseCanvas(c)
    if (!stale()) busy.value = false
  }
}

async function onFile(file: File) {
  const stale = runs.start()
  error.value = ''
  note.value = ''
  bmp?.close()
  bmp = null
  originalFile.value = null
  if (result.value) URL.revokeObjectURL(result.value.url)
  result.value = null
  if (imgUrl.value) URL.revokeObjectURL(imgUrl.value)
  imgUrl.value = null
  try {
    const d = await decodeImage(file)
    if (stale()) return d.bitmap.close()
    bmp = d.bitmap
    note.value = scaledNote(d, t)
    originalFile.value = file
    imgUrl.value = URL.createObjectURL(file)
  } catch (err: unknown) {
    if (!stale()) error.value = errText(err, t, 'ui.img.common.errRead')
    return
  }
  sel.x = 0.3
  sel.y = 0.3
  sel.w = 0.4
  sel.h = 0.4
}

const downloadName = computed(() =>
  result.value ? outFileName(originalFile.value?.name || 'image', '-censored', result.value.type) : '',
)
</script>

<template>
  <section class="mx-auto max-w-3xl px-4 pt-12">
    <h1 class="text-3xl sm:text-4xl font-semibold tracking-tight">{{ t('tools.pixelate-image.title') }}</h1>
    <p class="mt-3 text-[color:var(--muted)]">{{ t('tools.pixelate-image.sub') }}</p>

      <DropZone :busy="busy" :has-file="!!originalFile" :cta="t('ui.img.common.chooseImage')" :change-label="t('common.changeImage')" :busy-label="t('ui.img.common.working')" @file="onFile">
        <div v-if="originalFile" class="mt-6">
          <div class="flex flex-wrap gap-2 justify-center mb-4 text-sm">
            <button @click="mode = 'pixelate'" :disabled="busy" class="rounded-lg px-3 py-1.5 font-medium border transition" :class="mode === 'pixelate' ? 'btn-accent border-[color:var(--accent)]' : 'border-[color:var(--border)] text-[color:var(--muted)]'">{{ t('ui.img.pixelate.pixelate') }}</button>
            <button @click="mode = 'blur'" :disabled="busy" class="rounded-lg px-3 py-1.5 font-medium border transition" :class="mode === 'blur' ? 'btn-accent border-[color:var(--accent)]' : 'border-[color:var(--border)] text-[color:var(--muted)]'">{{ t('ui.img.pixelate.blur') }}</button>
            <label class="flex items-center gap-2 ml-2">{{ t('ui.img.pixelate.strength') }}
              <input type="range" min="4" max="40" step="1" v-model.number="intensity" :disabled="busy" />
            </label>
          </div>

          <div ref="wrap" class="relative mx-auto select-none touch-none max-w-full w-fit" @pointermove="onMove" @pointerup="endDrag" @pointercancel="endDrag">
            <img :src="imgUrl!" class="block max-h-[420px] w-auto max-w-full rounded-lg pointer-events-none" />
            <div class="absolute inset-0 rounded-lg">
              <div
                class="absolute border-2 border-[color:var(--ok)] cursor-move"
                :style="{ left: sel.x * 100 + '%', top: sel.y * 100 + '%', width: sel.w * 100 + '%', height: sel.h * 100 + '%', boxShadow: '0 0 0 9999px rgba(0,0,0,.35)' }"
                @pointerdown="startMove"
              >
                <span class="absolute -right-2 -bottom-2 h-4 w-4 rounded-full bg-[color:var(--ok)] border-2 border-[color:var(--surface)] cursor-nwse-resize" @pointerdown="startResize" />
              </div>
            </div>
          </div>

          <div class="mt-4 text-center">
            <button @click="apply" :disabled="busy" class="rounded-lg btn-accent px-5 py-1.5 font-semibold transition">{{ busy ? '…' : t('ui.img.pixelate.apply') }}</button>
          </div>
        </div>
        <p v-if="note" class="mt-4 text-sm warn">{{ note }}</p>
        <p v-if="error" class="mt-4 text-sm error" role="alert">{{ error }}</p>
      </DropZone>

      <div v-if="result" class="mt-8 text-center rounded-2xl border border-[color:var(--border)] bg-[color:var(--surface)] p-5">
        <img :src="result.url" class="max-h-72 mx-auto object-contain rounded-lg" />
        <a
          :href="result.url" :download="downloadName"
          class="inline-block mt-5 rounded-xl btn-accent px-6 py-3 font-semibold transition"
        >
          <Icon name="download" :size="18" :sw="2" class="inline-block align-middle mr-0.5" /> {{ t('ui.img.common.download') }}
        </a>
      </div>


    <div class="mt-16 text-[color:var(--muted)]">
      <h2 class="text-xl font-bold text-[color:var(--text)]">{{ t('tools.pixelate-image.howH2') }}</h2>
      <p class="mt-2">{{ t('tools.pixelate-image.howP') }}</p>
      <h2 class="text-xl font-bold text-[color:var(--text)] mt-6">{{ t('tools.pixelate-image.privH2') }}</h2>
      <p class="mt-2">{{ t('tools.pixelate-image.privP') }}</p>
    </div>
  </section>
</template>
