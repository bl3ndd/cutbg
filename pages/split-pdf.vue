<script setup lang="ts">
import { createPdfRunGuard, detachPages, loadEditablePdf, pdfErrorMessage, PdfToolError } from '~/utils/pdf'

const { t } = useI18n()

const file = ref<File | null>(null)
const total = ref(0)
const mode = ref<'each' | 'range'>('each')
const range = ref('')
const busy = ref(false)
const error = ref('')
const zipUrl = ref<string | null>(null)
const single = ref<string | null>(null)
const outPages = ref(0)

function clearOut() {
  if (zipUrl.value) URL.revokeObjectURL(zipUrl.value)
  if (single.value) URL.revokeObjectURL(single.value)
  zipUrl.value = null
  single.value = null
}

// "1-3,5,8-10" → нули-based индексы в пределах [0, total).
function parseRange(str: string, n: number): number[] {
  const out = new Set<number>()
  for (const part of str.split(',').map((s) => s.trim()).filter(Boolean)) {
    const m = part.match(/^(\d+)(?:\s*-\s*(\d+))?$/)
    if (!m) throw new PdfToolError(`Invalid range: "${part}"`, 'ui.pdf.errors.invalidRange', { part })
    const a = parseInt(m[1], 10)
    const b = m[2] ? parseInt(m[2], 10) : a
    const lo = Math.min(a, b)
    const hi = Math.max(a, b)
    for (let p = lo; p <= hi; p++) {
      if (p < 1 || p > n) throw new PdfToolError(`Page ${p} is out of range (1–${n}).`, 'ui.pdf.errors.outOfRange', { p, n })
      out.add(p - 1)
    }
  }
  if (!out.size) throw new PdfToolError('Enter at least one page, e.g. 1-3,5', 'ui.pdf.split.needPages')
  return [...out].sort((x, y) => x - y)
}

// Токен запуска: и чтение числа страниц, и сам сплит — новый файл отменяет старое.
const runs = createPdfRunGuard()

async function process() {
  if (!file.value) return
  const isCurrent = runs.start()
  const f = file.value
  const m = mode.value // снимок настроек: радио можно переключить посреди прогона
  const r = range.value
  busy.value = true
  error.value = ''
  clearOut()
  try {
    const { PDFDocument } = await import('pdf-lib')
    const src = await loadEditablePdf(await f.arrayBuffer())
    if (!isCurrent()) return
    total.value = src.getPageCount()
    await detachPages(src)
    if (m === 'each') {
      const JSZip = (await import('jszip')).default
      const zip = new JSZip()
      const base = f.name.replace(/\.pdf$/i, '')
      for (let i = 0; i < total.value; i++) {
        const doc = await PDFDocument.create()
        const [pg] = await doc.copyPages(src, [i])
        doc.addPage(pg)
        zip.file(`${base}-page-${i + 1}.pdf`, await doc.save())
      }
      const blob = await zip.generateAsync({ type: 'blob' })
      if (!isCurrent()) return
      zipUrl.value = URL.createObjectURL(blob)
      outPages.value = total.value
    } else {
      const idx = parseRange(r, total.value)
      const doc = await PDFDocument.create()
      const pages = await doc.copyPages(src, idx)
      pages.forEach((p) => doc.addPage(p))
      const bytes = await doc.save()
      if (!isCurrent()) return
      single.value = URL.createObjectURL(new Blob([bytes], { type: 'application/pdf' }))
      outPages.value = idx.length
    }
  } catch (err: unknown) {
    if (isCurrent()) error.value = err instanceof PdfToolError ? err.translate(t) : (err as Error)?.message || t('ui.pdf.errors.split')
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
  // Считываем число страниц для подсказки.
  try {
    const src = await loadEditablePdf(await f.arrayBuffer())
    if (isCurrent()) total.value = src.getPageCount()
  } catch (err) {
    if (!isCurrent()) return
    total.value = 0
    // запароленный файл — говорим сразу, а не после клика
    error.value = pdfErrorMessage(err, '', t)
  }
}
</script>

<template>
  <section class="mx-auto max-w-3xl px-4 pt-12">
    <h1 class="text-3xl sm:text-4xl font-semibold tracking-tight">{{ t('tools.split-pdf.title') }}</h1>
    <p class="mt-3 text-[color:var(--muted)]">{{ t('tools.split-pdf.sub') }}</p>

      <DropZone :busy="busy" :has-file="!!file" accept="application/pdf" :cta="t('ui.pdf.common.choosePdf')" :change-label="t('ui.pdf.common.changePdf')" :busy-label="t('ui.pdf.split.busy')" @file="onFile">
        <div v-if="file" class="mt-6 flex flex-col gap-3 items-center text-sm">
          <p class="text-[color:var(--muted-2)]">{{ t('ui.pdf.common.pageCount', { n: total }) }}</p>
          <div class="flex gap-4">
            <label class="flex items-center gap-1"><input type="radio" value="each" v-model="mode" /> {{ t('ui.pdf.split.each') }}</label>
            <label class="flex items-center gap-1"><input type="radio" value="range" v-model="mode" /> {{ t('ui.pdf.split.range') }}</label>
          </div>
          <label v-if="mode === 'range'" class="flex items-center gap-2">
            {{ t('ui.pdf.split.pages') }}
            <input v-model="range" type="text" :placeholder="t('ui.pdf.split.placeholder')"
              class="w-40 rounded border border-[color:var(--border)] bg-transparent px-2 py-1" />
          </label>
          <button
            @click="process" :disabled="busy"
            class="rounded-lg btn-accent px-5 py-2 font-semibold transition disabled:opacity-50"
          >
            {{ busy ? t('ui.pdf.split.busy') : mode === 'each' ? t('ui.pdf.split.splitBtn') : t('ui.pdf.split.extractBtn') }}
          </button>
        </div>
        <p v-if="error" class="mt-4 text-sm error" role="alert">{{ error }}</p>
      </DropZone>

      <div v-if="zipUrl || single" class="mt-8 text-center rounded-2xl border border-[color:var(--border)] bg-[color:var(--surface)] p-5">
        <i18n-t keypath="ui.pdf.split.result" tag="p" class="text-[color:var(--muted)] text-sm" scope="global">
          <template #count><span class="font-semibold text-[color:var(--ok)]">{{ t('ui.pdf.split.resultPages', { n: outPages }, outPages) }}</span></template>
        </i18n-t>
        <a v-if="zipUrl" :href="zipUrl" download="pages.zip" class="inline-block mt-4 rounded-xl btn-accent px-6 py-3 font-semibold transition">
          <Icon name="download" :size="18" :sw="2" class="inline-block align-middle mr-0.5" /> {{ t('common.downloadZip') }}
        </a>
        <a v-else-if="single" :href="single" download="extracted.pdf" class="inline-block mt-4 rounded-xl btn-accent px-6 py-3 font-semibold transition">
          <Icon name="download" :size="18" :sw="2" class="inline-block align-middle mr-0.5" /> {{ t('ui.pdf.common.downloadPdf') }}
        </a>
      </div>


    <div class="mt-16 text-[color:var(--muted)]">
      <h2 class="text-xl font-bold text-[color:var(--text)]">{{ t('tools.split-pdf.howH2') }}</h2>
      <p class="mt-2">{{ t('tools.split-pdf.howP') }}</p>
      <h2 class="text-xl font-bold text-[color:var(--text)] mt-6">{{ t('tools.split-pdf.privH2') }}</h2>
      <p class="mt-2">{{ t('tools.split-pdf.privP') }}</p>
    </div>
  </section>
</template>
