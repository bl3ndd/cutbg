<script setup lang="ts">
import type { PDFDocumentProxy } from 'pdfjs-dist/legacy/build/pdf.mjs'
import { createPdfRunGuard, pdfErrorMessage } from '~/utils/pdf'
import { closePdf, openPdfjs, renderPageToBlob } from '~/utils/pdfjs'

const { t } = useI18n()

const file = ref<File | null>(null)
const format = ref<'image/jpeg' | 'image/png'>('image/jpeg')
const quality = ref(2) // множитель рендера: 1 = 72 dpi, 2 = 144 dpi, 3 = 216 dpi
const busy = ref(false)
const error = ref('')
const stage = ref('')
const pages = ref<{ url: string; name: string }[]>([])
const zipUrl = ref<string | null>(null)

function clearOut() {
  pages.value.forEach((p) => URL.revokeObjectURL(p.url))
  pages.value = []
  if (zipUrl.value) URL.revokeObjectURL(zipUrl.value)
  zipUrl.value = null
}

const ext = computed(() => (format.value === 'image/png' ? 'png' : 'jpg'))

const runs = createPdfRunGuard()

// Новый файл во время обработки: старый прогон отменяем сразу, даже если
// новый окажется не PDF — иначе старый результат всплывёт поверх ошибки.
function cancelRun() {
  runs.start()
  busy.value = false
  stage.value = ''
}

async function process() {
  if (!file.value) return
  const isCurrent = runs.start()
  busy.value = true
  error.value = ''
  stage.value = t('ui.pdf.common.loadingEngine')
  clearOut()
  let pdf: PDFDocumentProxy | null = null
  try {
    const data = new Uint8Array(await file.value.arrayBuffer())
    pdf = await openPdfjs(data)
    const base = file.value.name.replace(/\.pdf$/i, '')
    const out: { blob: Blob; name: string }[] = []
    for (let i = 1; i <= pdf.numPages; i++) {
      if (!isCurrent()) return // пришёл новый файл/настройка — этот прогон уже не нужен
      stage.value = t('ui.pdf.toImage.rendering', { i, n: pdf.numPages })
      const page = await pdf.getPage(i)
      out.push({ blob: await renderPageToBlob(page, quality.value, format.value, 0.92), name: `${base}-page-${i}.${ext.value}` })
    }
    let zip: Blob | null = null
    if (out.length > 1) {
      const JSZip = (await import('jszip')).default
      const z = new JSZip()
      out.forEach((o) => z.file(o.name, o.blob))
      zip = await z.generateAsync({ type: 'blob' })
    }
    // URL создаём только для актуального прогона — устаревшие не текут
    if (!isCurrent()) return
    pages.value = out.map((o) => ({ url: URL.createObjectURL(o.blob), name: o.name }))
    if (zip) zipUrl.value = URL.createObjectURL(zip)
  } catch (err) {
    if (isCurrent()) error.value = pdfErrorMessage(err, t('ui.pdf.errors.convert'), t)
  } finally {
    closePdf(pdf)
    if (isCurrent()) {
      busy.value = false
      stage.value = ''
    }
  }
}

async function onFile(f: File) {
  cancelRun()
  clearOut()
  error.value = ''
  if (f.type !== 'application/pdf' && !f.name.toLowerCase().endsWith('.pdf')) {
    error.value = t('ui.pdf.errors.notPdf')
    return
  }
  file.value = f
  await process()
}
</script>

<template>
  <section class="mx-auto max-w-3xl px-4 pt-12">
    <h1 class="text-3xl sm:text-4xl font-semibold tracking-tight">{{ t('tools.pdf-to-jpg.title') }}</h1>
    <p class="mt-3 text-[color:var(--muted)]">{{ t('tools.pdf-to-jpg.sub') }}</p>

      <DropZone :busy="busy" :has-file="!!file" accept="application/pdf" :cta="t('ui.pdf.common.choosePdf')" :change-label="t('ui.pdf.common.changePdf')" :busy-label="t('ui.pdf.toImage.busy')" @file="onFile">
        <div v-if="file" class="mt-6 flex flex-wrap gap-4 items-center justify-center text-sm">
          <label class="flex items-center gap-2">
            {{ t('ui.pdf.toImage.format') }}
            <select v-model="format" @change="process" :disabled="busy" class="rounded border border-[color:var(--border)] bg-transparent px-2 py-1">
              <option value="image/jpeg">JPG</option>
              <option value="image/png">PNG</option>
            </select>
          </label>
          <label class="flex items-center gap-2">
            {{ t('ui.pdf.toImage.quality') }}
            <select v-model.number="quality" @change="process" :disabled="busy" class="rounded border border-[color:var(--border)] bg-transparent px-2 py-1">
              <option :value="1">{{ t('ui.pdf.toImage.standard') }}</option>
              <option :value="2">{{ t('ui.pdf.toImage.high') }}</option>
              <option :value="3">{{ t('ui.pdf.toImage.max') }}</option>
            </select>
          </label>
        </div>
        <p v-if="busy && stage" class="mt-4 text-center text-sm text-[color:var(--muted)]">
          <span class="inline-block w-3.5 h-3.5 rounded-full border-2 border-[color:var(--accent)] border-t-transparent animate-spin align-middle mr-1" />
          {{ stage }}
        </p>
        <p v-if="error" class="mt-4 text-sm error" role="alert">{{ error }}</p>
      </DropZone>

      <div v-if="pages.length" class="mt-8 rounded-2xl border border-[color:var(--border)] bg-[color:var(--surface)] p-5 text-center">
        <p class="text-[color:var(--muted)] text-sm">
          {{ t('ui.pdf.toImage.result', { n: pages.length }, pages.length) }} → <span class="font-semibold uppercase text-[color:var(--ok)]">{{ ext }}</span>
        </p>
        <a
          v-if="zipUrl" :href="zipUrl" :download="`pages.zip`"
          class="inline-block mt-4 rounded-xl btn-accent px-6 py-3 font-semibold transition"
        >
          <Icon name="download" :size="18" :sw="2" class="inline-block align-middle mr-0.5" /> {{ t('common.downloadZip') }}
        </a>
        <a
          v-else :href="pages[0].url" :download="pages[0].name"
          class="inline-block mt-4 rounded-xl btn-accent px-6 py-3 font-semibold transition"
        >
          <Icon name="download" :size="18" :sw="2" class="inline-block align-middle mr-0.5" /> {{ t('ui.pdf.toImage.download', { fmt: ext.toUpperCase() }) }}
        </a>
        <div class="mt-5 grid grid-cols-2 sm:grid-cols-3 gap-3">
          <img v-for="p in pages.slice(0, 6)" :key="p.name" :src="p.url" class="rounded-lg border border-[color:var(--border)] w-full object-contain max-h-40" />
        </div>
      </div>



    <div class="mt-16 text-[color:var(--muted)]">
      <h2 class="text-xl font-bold text-[color:var(--text)]">{{ t('tools.pdf-to-jpg.howH2') }}</h2>
      <p class="mt-2">{{ t('tools.pdf-to-jpg.howP') }}</p>
      <h2 class="text-xl font-bold text-[color:var(--text)] mt-6">{{ t('tools.pdf-to-jpg.privH2') }}</h2>
      <p class="mt-2">{{ t('tools.pdf-to-jpg.privP') }}</p>
    </div>
  </section>
</template>
