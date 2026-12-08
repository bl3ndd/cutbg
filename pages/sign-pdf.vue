<script setup lang="ts">
import { createPdfRunGuard, loadEditablePdf, pdfErrorMessage } from '~/utils/pdf'
import { toUserSpace, visibleFrame } from '~/utils/pdfGeometry'

const { t } = useI18n()

const file = ref<File | null>(null)
const total = ref(0)
const pageNum = ref(1)
const position = ref('bottom-right')
const sizePct = ref(28) // ширина подписи в % от ширины страницы
const busy = ref(false)
const error = ref('')
const outUrl = ref<string | null>(null)

const pad = ref<HTMLCanvasElement | null>(null)
const hasInk = ref(false)
let drawing = false
let last: { x: number; y: number } | null = null

const POSITIONS = ['bottom-right', 'bottom-left', 'top-right', 'top-left']
const POSITION_LABELS: Record<string, string> = {
  'bottom-center': 'ui.pdf.common.positions.bottomCenter',
  'bottom-right': 'ui.pdf.common.positions.bottomRight',
  'bottom-left': 'ui.pdf.common.positions.bottomLeft',
  'top-center': 'ui.pdf.common.positions.topCenter',
  'top-right': 'ui.pdf.common.positions.topRight',
  'top-left': 'ui.pdf.common.positions.topLeft',
}

function padPoint(e: PointerEvent) {
  const c = pad.value!
  const r = c.getBoundingClientRect()
  return { x: ((e.clientX - r.left) / r.width) * c.width, y: ((e.clientY - r.top) / r.height) * c.height }
}
function startDraw(e: PointerEvent) {
  if (!pad.value) return
  drawing = true
  last = padPoint(e)
  ;(e.target as Element).setPointerCapture?.(e.pointerId)
}
function moveDraw(e: PointerEvent) {
  if (!drawing || !pad.value) return
  const ctx = pad.value.getContext('2d')!
  const p = padPoint(e)
  ctx.strokeStyle = '#0f172a'
  ctx.lineWidth = 2.6
  ctx.lineCap = 'round'
  ctx.lineJoin = 'round'
  ctx.beginPath()
  ctx.moveTo(last!.x, last!.y)
  ctx.lineTo(p.x, p.y)
  ctx.stroke()
  last = p
  hasInk.value = true
}
function endDraw() {
  drawing = false
  last = null
}
function clearPad() {
  const c = pad.value
  if (!c) return
  c.getContext('2d')!.clearRect(0, 0, c.width, c.height)
  hasInk.value = false
}

function clearOut() {
  if (outUrl.value) URL.revokeObjectURL(outUrl.value)
  outUrl.value = null
}

const runs = createPdfRunGuard()

async function apply() {
  if (!file.value || !pad.value || !hasInk.value) return
  const isCurrent = runs.start()
  busy.value = true
  error.value = ''
  clearOut()
  try {
    const sigBlob = await new Promise<Blob | null>((r) => pad.value!.toBlob(r, 'image/png'))
    if (!sigBlob) throw new Error('no signature')
    const { degrees } = await import('pdf-lib')
    const doc = await loadEditablePdf(await file.value.arrayBuffer())
    const png = await doc.embedPng(new Uint8Array(await sigBlob.arrayBuffer()))
    const n = Number.isFinite(pageNum.value) ? Math.round(pageNum.value) : doc.getPageCount()
    const page = doc.getPage(Math.min(Math.max(n, 1), doc.getPageCount()) - 1)
    // Считаем в том, что видит читатель (CropBox с учётом /Rotate), потом переводим
    // в координаты страницы: иначе на повёрнутой/обрезанной странице подпись уезжает
    // за край или ложится боком.
    const frame = visibleFrame(page)
    const w = (frame.width * sizePct.value) / 100
    const h = w * (png.height / png.width)
    const m = 24
    const vx = position.value.includes('right') ? frame.width - w - m : m
    const vy = position.value.includes('top') ? frame.height - h - m : m
    const { x, y } = toUserSpace(frame, vx, vy)
    page.drawImage(png, { x, y, width: w, height: h, rotate: degrees(frame.rotation) })
    const bytes = await doc.save()
    if (!isCurrent()) return // пока подписывали, пришёл другой файл
    outUrl.value = URL.createObjectURL(new Blob([bytes], { type: 'application/pdf' }))
  } catch (err) {
    if (isCurrent()) error.value = pdfErrorMessage(err, t('ui.pdf.errors.sign'), t)
  } finally {
    if (isCurrent()) busy.value = false
  }
}

async function onFile(f: File) {
  const isCurrent = runs.start()
  busy.value = false
  clearOut()
  error.value = ''
  if (f.type !== 'application/pdf' && !f.name.toLowerCase().endsWith('.pdf')) {
    error.value = t('ui.pdf.errors.notPdf')
    return
  }
  file.value = f
  try {
    const doc = await loadEditablePdf(await f.arrayBuffer())
    if (!isCurrent()) return
    total.value = doc.getPageCount()
    pageNum.value = total.value // по умолчанию последняя страница
  } catch (err) {
    if (!isCurrent()) return
    total.value = 0
    // запароленный файл — говорим сразу, а не после подписи
    error.value = pdfErrorMessage(err, '', t)
  }
}
</script>

<template>
  <section class="mx-auto max-w-3xl px-4 pt-12">
    <h1 class="text-3xl sm:text-4xl font-semibold tracking-tight">{{ t('tools.sign-pdf.title') }}</h1>
    <p class="mt-3 text-[color:var(--muted)]">{{ t('tools.sign-pdf.sub') }}</p>

      <DropZone :busy="busy" :has-file="!!file" accept="application/pdf" :cta="t('ui.pdf.common.choosePdf')" :change-label="t('ui.pdf.common.changePdf')" :busy-label="t('ui.pdf.sign.busy')" @file="onFile">
        <div v-if="file" class="mt-6">
          <p class="text-center text-sm text-[color:var(--muted-2)] mb-2">{{ t('ui.pdf.sign.draw') }}</p>
          <div class="mx-auto max-w-md rounded-xl border-2 border-dashed border-[color:var(--border)] bg-[#ffffff]">
            <canvas
              ref="pad" width="600" height="200"
              class="w-full touch-none cursor-crosshair rounded-xl"
              style="aspect-ratio: 3 / 1"
              @pointerdown="startDraw" @pointermove="moveDraw" @pointerup="endDraw" @pointerleave="endDraw"
            />
          </div>
          <div class="mt-3 flex flex-wrap gap-4 items-center justify-center text-sm">
            <button @click="clearPad" class="text-[color:var(--muted)] link-accent transition-colors underline">{{ t('ui.pdf.sign.clear') }}</button>
            <label class="flex items-center gap-2">
              {{ t('ui.pdf.common.page') }}
              <input type="number" min="1" :max="total" v-model.number="pageNum" class="w-16 rounded border border-[color:var(--border)] bg-transparent px-2 py-1" />
              <span class="text-[color:var(--muted-2)]">/ {{ total }}</span>
            </label>
            <label class="flex items-center gap-2">
              {{ t('ui.pdf.sign.where') }}
              <select v-model="position" class="rounded border border-[color:var(--border)] bg-transparent px-2 py-1">
                <option v-for="p in POSITIONS" :key="p" :value="p">{{ t(POSITION_LABELS[p]) }}</option>
              </select>
            </label>
            <label class="flex items-center gap-2">
              {{ t('ui.pdf.sign.size') }}
              <input type="range" min="12" max="50" step="2" v-model.number="sizePct" />
            </label>
          </div>
          <div class="mt-5 text-center">
            <button
              @click="apply" :disabled="busy || !hasInk"
              class="rounded-xl btn-accent px-6 py-2.5 font-semibold transition disabled:opacity-40"
            >
              {{ busy ? t('ui.pdf.sign.busy') : t('ui.pdf.sign.place') }}
            </button>
          </div>
        </div>
        <p v-if="error" class="mt-4 text-sm error" role="alert">{{ error }}</p>
      </DropZone>

      <div v-if="outUrl" class="mt-8 text-center rounded-2xl border border-[color:var(--border)] bg-[color:var(--surface)] p-5">
        <i18n-t keypath="ui.pdf.sign.result" tag="p" class="text-[color:var(--muted)] text-sm" scope="global">
          <template #page><span class="font-semibold text-[color:var(--ok)]">{{ pageNum }}</span></template>
        </i18n-t>
        <a :href="outUrl" download="signed.pdf" class="inline-block mt-4 rounded-xl btn-accent px-6 py-3 font-semibold transition">
          <Icon name="download" :size="18" :sw="2" class="inline-block align-middle mr-0.5" /> {{ t('ui.pdf.sign.download') }}
        </a>
      </div>


    <div class="mt-16 text-[color:var(--muted)]">
      <h2 class="text-xl font-bold text-[color:var(--text)]">{{ t('tools.sign-pdf.howH2') }}</h2>
      <p class="mt-2">{{ t('tools.sign-pdf.howP') }}</p>
      <h2 class="text-xl font-bold text-[color:var(--text)] mt-6">{{ t('tools.sign-pdf.privH2') }}</h2>
      <p class="mt-2">{{ t('tools.sign-pdf.privP') }}</p>
    </div>
  </section>
</template>
