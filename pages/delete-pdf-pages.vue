<script setup lang="ts">
import { createPdfRunGuard, detachPages, loadEditablePdf, pdfErrorMessage, PdfToolError } from '~/utils/pdf'

const { t } = useI18n()

const file = ref<File | null>(null)
const total = ref(0)
const range = ref('')
const busy = ref(false)
const error = ref('')
const outUrl = ref<string | null>(null)
const keptCount = ref(0)

function clearOut() {
  if (outUrl.value) URL.revokeObjectURL(outUrl.value)
  outUrl.value = null
}

// "2,5-7" → набор нулей-based индексов для УДАЛЕНИЯ
function parseRange(str: string, n: number): Set<number> {
  const out = new Set<number>()
  for (const part of str.split(',').map((s) => s.trim()).filter(Boolean)) {
    const m = part.match(/^(\d+)(?:\s*-\s*(\d+))?$/)
    if (!m) throw new PdfToolError(`Invalid range: "${part}"`, 'ui.pdf.errors.invalidRange', { part })
    const a = parseInt(m[1], 10)
    const b = m[2] ? parseInt(m[2], 10) : a
    for (let p = Math.min(a, b); p <= Math.max(a, b); p++) {
      if (p < 1 || p > n) throw new PdfToolError(`Page ${p} is out of range (1–${n}).`, 'ui.pdf.errors.outOfRange', { p, n })
      out.add(p - 1)
    }
  }
  if (!out.size) throw new PdfToolError('Enter which pages to delete, e.g. 2,5-7', 'ui.pdf.delete.needPages')
  return out
}

// Токен запуска: и чтение числа страниц, и само удаление — новый файл отменяет старое.
const runs = createPdfRunGuard()

async function process() {
  if (!file.value) return
  const isCurrent = runs.start()
  const r = range.value // снимок: поле можно поменять посреди прогона
  busy.value = true
  error.value = ''
  clearOut()
  try {
    const { PDFDocument } = await import('pdf-lib')
    const src = await loadEditablePdf(await file.value.arrayBuffer())
    if (!isCurrent()) return
    const n = src.getPageCount()
    total.value = n
    const remove = parseRange(r, n)
    const keep = Array.from({ length: n }, (_, i) => i).filter((i) => !remove.has(i))
    if (!keep.length) throw new PdfToolError('You cannot delete every page.', 'ui.pdf.delete.cannotDeleteAll')
    await detachPages(src)
    const out = await PDFDocument.create()
    const pages = await out.copyPages(src, keep)
    pages.forEach((p) => out.addPage(p))
    const bytes = await out.save()
    if (!isCurrent()) return
    keptCount.value = keep.length
    outUrl.value = URL.createObjectURL(new Blob([bytes], { type: 'application/pdf' }))
  } catch (err: unknown) {
    if (isCurrent()) error.value = err instanceof PdfToolError ? err.translate(t) : (err as Error)?.message || t('ui.pdf.errors.edit')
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
    <h1 class="text-3xl sm:text-4xl font-semibold tracking-tight">{{ t('tools.delete-pdf-pages.title') }}</h1>
    <p class="mt-3 text-[color:var(--muted)]">{{ t('tools.delete-pdf-pages.sub') }}</p>

      <DropZone :busy="busy" :has-file="!!file" accept="application/pdf" :cta="t('ui.pdf.common.choosePdf')" :change-label="t('ui.pdf.common.changePdf')" :busy-label="t('ui.pdf.delete.busy')" @file="onFile">
        <div v-if="file" class="mt-6 flex flex-col gap-3 items-center text-sm">
          <span class="text-[color:var(--muted-2)]">{{ t('ui.pdf.common.pageCount', { n: total }) }}</span>
          <label class="flex items-center gap-2">
            {{ t('ui.pdf.delete.label') }}
            <input v-model="range" type="text" :placeholder="t('ui.pdf.delete.placeholder')"
              class="w-44 rounded border border-[color:var(--border)] bg-transparent px-2 py-1" />
          </label>
          <button @click="process" :disabled="busy" class="rounded-lg btn-accent px-5 py-2 font-semibold transition disabled:opacity-50">
            {{ busy ? t('ui.pdf.delete.busy') : t('ui.pdf.delete.button') }}
          </button>
        </div>
        <p v-if="error" class="mt-4 text-sm error" role="alert">{{ error }}</p>
      </DropZone>

      <div v-if="outUrl" class="mt-8 text-center rounded-2xl border border-[color:var(--border)] bg-[color:var(--surface)] p-5">
        <i18n-t keypath="ui.pdf.delete.result" tag="p" :plural="keptCount" class="text-[color:var(--muted)] text-sm" scope="global">
          <template #num><span class="font-semibold text-[color:var(--ok)]">{{ keptCount }}</span></template>
        </i18n-t>
        <a :href="outUrl" download="edited.pdf" class="inline-block mt-4 rounded-xl btn-accent px-6 py-3 font-semibold transition">
          <Icon name="download" :size="18" :sw="2" class="inline-block align-middle mr-0.5" /> {{ t('ui.pdf.common.downloadPdf') }}
        </a>
      </div>

    <div class="mt-16 text-[color:var(--muted)]">
      <h2 class="text-xl font-bold text-[color:var(--text)]">{{ t('tools.delete-pdf-pages.howH2') }}</h2>
      <p class="mt-2">{{ t('tools.delete-pdf-pages.howP') }}</p>
      <h2 class="text-xl font-bold text-[color:var(--text)] mt-6">{{ t('tools.delete-pdf-pages.privH2') }}</h2>
      <p class="mt-2">{{ t('tools.delete-pdf-pages.privP') }}</p>
    </div>
  </section>
</template>
