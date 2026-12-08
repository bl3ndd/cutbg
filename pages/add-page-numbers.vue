<script setup lang="ts">
import { createPdfRunGuard, loadEditablePdf, pdfErrorMessage, startNumber } from '~/utils/pdf'
import { toUserSpace, visibleFrame } from '~/utils/pdfGeometry'

const { t } = useI18n()

const file = ref<File | null>(null)
const total = ref(0)
const position = ref('bottom-center')
const withTotal = ref(false)
const start = ref(1)
const busy = ref(false)
const error = ref('')
const outUrl = ref<string | null>(null)

const POSITIONS = ['bottom-center', 'bottom-right', 'bottom-left', 'top-center', 'top-right', 'top-left']
const POSITION_LABELS: Record<string, string> = {
  'bottom-center': 'ui.pdf.common.positions.bottomCenter',
  'bottom-right': 'ui.pdf.common.positions.bottomRight',
  'bottom-left': 'ui.pdf.common.positions.bottomLeft',
  'top-center': 'ui.pdf.common.positions.topCenter',
  'top-right': 'ui.pdf.common.positions.topRight',
  'top-left': 'ui.pdf.common.positions.topLeft',
}

function clearOut() {
  if (outUrl.value) URL.revokeObjectURL(outUrl.value)
  outUrl.value = null
}

// Токен запуска: смена файла/настроек посреди прогона — старый результат выбрасываем.
const runs = createPdfRunGuard()

async function process() {
  if (!file.value) return
  const isCurrent = runs.start()
  busy.value = true
  error.value = ''
  clearOut()
  try {
    const { StandardFonts, rgb, degrees } = await import('pdf-lib')
    const doc = await loadEditablePdf(await file.value.arrayBuffer())
    if (!isCurrent()) return
    const font = await doc.embedFont(StandardFonts.Helvetica)
    const pages = doc.getPages()
    total.value = pages.length
    const first = startNumber(start.value)
    const size = 11
    const m = 28
    pages.forEach((page, i) => {
      const label = withTotal.value ? `${first + i} / ${first + pages.length - 1}` : `${first + i}`
      const tw = font.widthOfTextAtSize(label, size)
      // позиция — в видимой рамке (CropBox + /Rotate), иначе на повёрнутых и
      // обрезанных страницах номер уезжает за край или стоит боком
      const frame = visibleFrame(page)
      const vx = position.value.includes('left') ? m : position.value.includes('right') ? frame.width - m - tw : (frame.width - tw) / 2
      const vy = position.value.includes('top') ? frame.height - m : m
      const { x, y } = toUserSpace(frame, vx, vy)
      page.drawText(label, { x, y, size, font, color: rgb(0.25, 0.28, 0.35), rotate: degrees(frame.rotation) })
    })
    const bytes = await doc.save()
    if (!isCurrent()) return
    outUrl.value = URL.createObjectURL(new Blob([bytes], { type: 'application/pdf' }))
  } catch (err) {
    if (isCurrent()) error.value = pdfErrorMessage(err, t('ui.pdf.errors.number'), t)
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
    const n = (await loadEditablePdf(await f.arrayBuffer())).getPageCount()
    if (!isCurrent()) return
    total.value = n
  } catch {
    if (!isCurrent()) return
    total.value = 0
  }
  await process()
}
</script>

<template>
  <section class="mx-auto max-w-3xl px-4 pt-12">
    <h1 class="text-3xl sm:text-4xl font-semibold tracking-tight">{{ t('tools.add-page-numbers.title') }}</h1>
    <p class="mt-3 text-[color:var(--muted)]">{{ t('tools.add-page-numbers.sub') }}</p>

      <DropZone :busy="busy" :has-file="!!file" accept="application/pdf" :cta="t('ui.pdf.common.choosePdf')" :change-label="t('ui.pdf.common.changePdf')" :busy-label="t('ui.pdf.numbers.busy')" @file="onFile">
        <div v-if="file" class="mt-6 flex flex-wrap gap-4 items-center justify-center text-sm">
          <span class="text-[color:var(--muted-2)]">{{ t('ui.pdf.common.pageCount', { n: total }) }}</span>
          <label class="flex items-center gap-2">
            {{ t('ui.pdf.numbers.position') }}
            <select v-model="position" @change="process" :disabled="busy" class="rounded border border-[color:var(--border)] bg-transparent px-2 py-1">
              <option v-for="p in POSITIONS" :key="p" :value="p">{{ t(POSITION_LABELS[p]) }}</option>
            </select>
          </label>
          <label class="flex items-center gap-2">
            {{ t('ui.pdf.numbers.startAt') }}
            <input type="number" min="0" v-model.number="start" @change="process" :disabled="busy" class="w-16 rounded border border-[color:var(--border)] bg-transparent px-2 py-1" />
          </label>
          <label class="flex items-center gap-1">
            <input type="checkbox" v-model="withTotal" @change="process" :disabled="busy" /> {{ t('ui.pdf.numbers.showTotal') }}
          </label>
        </div>
        <p v-if="error" class="mt-4 text-sm error" role="alert">{{ error }}</p>
      </DropZone>

      <div v-if="outUrl" class="mt-8 text-center rounded-2xl border border-[color:var(--border)] bg-[color:var(--surface)] p-5">
        <i18n-t keypath="ui.pdf.numbers.result" tag="p" class="text-[color:var(--muted)] text-sm" scope="global">
          <template #n><span class="font-semibold text-[color:var(--ok)]">{{ total }}</span></template>
        </i18n-t>
        <a :href="outUrl" download="numbered.pdf" class="inline-block mt-4 rounded-xl btn-accent px-6 py-3 font-semibold transition">
          <Icon name="download" :size="18" :sw="2" class="inline-block align-middle mr-0.5" /> {{ t('ui.pdf.common.downloadPdf') }}
        </a>
      </div>


    <div class="mt-16 text-[color:var(--muted)]">
      <h2 class="text-xl font-bold text-[color:var(--text)]">{{ t('tools.add-page-numbers.howH2') }}</h2>
      <p class="mt-2">{{ t('tools.add-page-numbers.howP') }}</p>
      <h2 class="text-xl font-bold text-[color:var(--text)] mt-6">{{ t('tools.add-page-numbers.privH2') }}</h2>
      <p class="mt-2">{{ t('tools.add-page-numbers.privP') }}</p>
    </div>
  </section>
</template>
