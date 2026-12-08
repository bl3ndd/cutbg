<script setup lang="ts">
import { createPdfRunGuard, loadEditablePdf, pdfErrorMessage, PdfToolError } from '~/utils/pdf'

const { t } = useI18n()

const files = ref<File[]>([])
const pdfUrl = ref<string | null>(null)
const pageCount = ref(0)
const busy = ref(false)
const error = ref('')
// Тот же текст без имени файла — его забирает аналитика (data-track-message).
const errorTrack = ref('')

const runs = createPdfRunGuard()

async function process() {
  if (files.value.length < 1) return
  const isCurrent = runs.start()
  busy.value = true
  error.value = ''
  if (pdfUrl.value) {
    URL.revokeObjectURL(pdfUrl.value)
    pdfUrl.value = null
  }
  try {
    const { PDFDocument } = await import('pdf-lib')
    const merged = await PDFDocument.create()
    for (const f of files.value) {
      const src = await loadEditablePdf(await f.arrayBuffer()).catch((err) => {
        // в пачке говорим, какой именно файл запаролен
        throw err instanceof PdfToolError ? err.inFile(f.name) : err
      })
      if (!isCurrent()) return // пока читали, пришла новая пачка
      const pages = await merged.copyPages(src, src.getPageIndices())
      pages.forEach((p) => merged.addPage(p))
    }
    const bytes = await merged.save()
    if (!isCurrent()) return
    pageCount.value = merged.getPageCount()
    pdfUrl.value = URL.createObjectURL(new Blob([bytes], { type: 'application/pdf' }))
  } catch (err) {
    if (isCurrent()) {
      error.value = pdfErrorMessage(err, t('ui.pdf.errors.merge'), t)
      errorTrack.value = err instanceof PdfToolError && err.file ? err.withoutFile().translate(t) : ''
    }
  } finally {
    if (isCurrent()) busy.value = false
  }
}

function onFiles(fs: File[]) {
  // новая пачка отменяет текущую склейку, даже если в ней нет PDF
  runs.start()
  busy.value = false
  if (pdfUrl.value) URL.revokeObjectURL(pdfUrl.value)
  pdfUrl.value = null
  error.value = ''
  files.value = fs.filter((f) => f.type === 'application/pdf' || f.name.toLowerCase().endsWith('.pdf'))
  if (!files.value.length) {
    error.value = t('ui.pdf.errors.notPdfs')
    return
  }
  process()
}
</script>

<template>
  <section class="mx-auto max-w-3xl px-4 pt-12">
    <h1 class="text-3xl sm:text-4xl font-semibold tracking-tight">{{ t('tools.merge-pdf.title') }}</h1>
    <p class="mt-3 text-[color:var(--muted)]">{{ t('tools.merge-pdf.sub') }}</p>

      <DropZone :busy="busy" :has-file="!!files.length" multiple accept="application/pdf" :cta="t('ui.pdf.common.choosePdfs')" :change-label="t('ui.pdf.common.changePdfs')" :busy-label="t('ui.pdf.merge.busy')" @files="onFiles">
        <p v-if="files.length" class="mt-4 text-center text-sm text-[color:var(--muted)]">{{ t('ui.pdf.merge.selected', { n: files.length }, files.length) }}</p>
        <ul v-if="files.length" class="mt-3 text-left text-sm mx-auto max-w-md divide-y divide-[color:var(--border)]">
          <li v-for="(f, i) in files" :key="f.name + i" class="flex items-center gap-2 py-2 text-[color:var(--muted)]">
            <span class="text-xs text-[color:var(--muted-2)] tabular-nums w-5">{{ i + 1 }}.</span>
            <span class="truncate">{{ f.name }}</span>
          </li>
        </ul>
        <p v-if="error" class="mt-4 text-sm error" role="alert" :data-track-message="errorTrack || undefined">{{ error }}</p>
      </DropZone>

      <div v-if="pdfUrl" class="mt-8 text-center rounded-2xl border border-[color:var(--border)] bg-[color:var(--surface)] p-5">
        <p class="text-[color:var(--muted)] text-sm">
          {{ t('ui.pdf.merge.resultFrom', { n: files.length }) }} → <span class="font-semibold text-[color:var(--ok)]">{{ t('ui.pdf.merge.resultTo', { n: pageCount }) }}</span>
        </p>
        <a :href="pdfUrl" download="merged.pdf" class="inline-block mt-4 rounded-xl btn-accent px-6 py-3 font-semibold transition">
          <Icon name="download" :size="18" :sw="2" class="inline-block align-middle mr-0.5" /> {{ t('ui.pdf.merge.download') }}
        </a>
      </div>


    <div class="mt-16 text-[color:var(--muted)]">
      <h2 class="text-xl font-bold text-[color:var(--text)]">{{ t('tools.merge-pdf.howH2') }}</h2>
      <p class="mt-2">{{ t('tools.merge-pdf.howP') }}</p>
      <h2 class="text-xl font-bold text-[color:var(--text)] mt-6">{{ t('tools.merge-pdf.privH2') }}</h2>
      <p class="mt-2">{{ t('tools.merge-pdf.privP') }}</p>
    </div>
  </section>
</template>
