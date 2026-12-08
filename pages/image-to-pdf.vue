<script setup lang="ts">
import { createPdfRunGuard, PdfToolError } from '~/utils/pdf'
import { addImagePage, type PageSize } from '~/utils/pdfImage'

const { t } = useI18n()

const files = ref<File[]>([])
const pdfUrl = ref<string | null>(null)
const count = ref(0)
const busy = ref(false)
const error = ref('')
const pageSize = ref<PageSize>('a4')

const runs = createPdfRunGuard()

async function process() {
  if (!files.value.length) return
  const isCurrent = runs.start()
  const list = files.value
  const size = pageSize.value
  busy.value = true
  error.value = ''
  if (pdfUrl.value) {
    URL.revokeObjectURL(pdfUrl.value)
    pdfUrl.value = null
  }
  try {
    const { PDFDocument } = await import('pdf-lib')
    const pdf = await PDFDocument.create()
    for (const f of list) {
      if (!isCurrent()) return // пришла новая пачка/размер — этот прогон не нужен
      await addImagePage(pdf, f, size)
    }
    const out = await pdf.save()
    if (!isCurrent()) return
    pdfUrl.value = URL.createObjectURL(new Blob([out], { type: 'application/pdf' }))
    count.value = list.length
  } catch (err: unknown) {
    if (isCurrent()) error.value = err instanceof PdfToolError ? err.translate(t) : (err as Error)?.message || t('ui.pdf.errors.buildShort')
  } finally {
    if (isCurrent()) busy.value = false
  }
}

function onFiles(fs: File[]) {
  files.value = fs
  process()
}
</script>

<template>
  <section class="mx-auto max-w-3xl px-4 pt-12">
    <h1 class="text-3xl sm:text-4xl font-semibold tracking-tight">{{ $t('tools.image-to-pdf.title') }}</h1>
    <p class="mt-3 text-[color:var(--muted)]">
      {{ $t('tools.image-to-pdf.sub') }}
    </p>

      <DropZone
        :busy="busy" :has-file="!!files.length" multiple
        :cta="t('ui.pdf.common.chooseImages')" :busy-label="t('ui.pdf.fromImages.busy')" @files="onFiles"
      >
        <label v-if="files.length" class="flex items-center justify-center gap-2 mt-4 text-sm">
          {{ t('ui.pdf.fromImages.pageSize') }}
          <select v-model="pageSize" @change="process" :disabled="busy" class="rounded border border-[color:var(--border)] bg-transparent px-2 py-1">
            <option value="a4">A4</option>
            <option value="letter">{{ t('ui.pdf.fromImages.letter') }}</option>
            <option value="image">{{ t('ui.pdf.fromImages.sameAsImage') }}</option>
          </select>
        </label>
        <p v-if="error" class="mt-4 text-sm error" role="alert">{{ error }}</p>
      </DropZone>

      <div v-if="pdfUrl" class="mt-8 text-center rounded-2xl border border-[color:var(--border)] bg-[color:var(--surface)] p-5">
        <p class="text-[color:var(--muted)] text-sm">
          {{ t('ui.pdf.fromImages.result', { n: count }, count) }} →
          <span class="font-semibold text-[color:var(--ok)]">1 PDF</span>
        </p>
        <a
          :href="pdfUrl" download="images.pdf"
          class="inline-block mt-4 rounded-xl btn-accent px-6 py-3 font-semibold transition"
        >
          <Icon name="download" :size="18" :sw="2" class="inline-block align-middle mr-0.5" /> {{ t('ui.pdf.common.downloadPdf') }}
        </a>
      </div>


    <div class="mt-16 text-[color:var(--muted)]">
      <h2 class="text-xl font-bold text-[color:var(--text)]">{{ $t('tools.image-to-pdf.howH2') }}</h2>
      <p class="mt-2">
        {{ $t('tools.image-to-pdf.howP') }}
      </p>
      <h2 class="text-xl font-bold text-[color:var(--text)] mt-6">{{ $t('tools.image-to-pdf.privH2') }}</h2>
      <p class="mt-2">{{ $t('tools.image-to-pdf.privP') }}</p>
    </div>
  </section>
</template>
