<script setup lang="ts">
import { fmtSize, savedPercent } from '~/utils/image'
import type { PDFDocumentProxy } from 'pdfjs-dist/legacy/build/pdf.mjs'
import { createPdfRunGuard, pdfErrorMessage } from '~/utils/pdf'
import { closePdf, openPdfjs, renderPageToBlob } from '~/utils/pdfjs'

const { t } = useI18n()

// уровень сжатия → (масштаб рендера, качество JPEG)
const LEVELS: Record<string, { scale: number; q: number }> = {
  less: { scale: 2, q: 0.82 },
  recommended: { scale: 1.5, q: 0.65 },
  more: { scale: 1.2, q: 0.5 },
  extreme: { scale: 1, q: 0.4 },
}

const file = ref<File | null>(null)
const level = ref<'less' | 'recommended' | 'more' | 'extreme'>('recommended')
const busy = ref(false)
const error = ref('')
const stage = ref('')
const result = ref<{ url: string; orig: number; size: number } | null>(null)
const grew = ref(false)

function clearOut() {
  if (result.value) URL.revokeObjectURL(result.value.url)
  result.value = null
  grew.value = false
}

const saved = computed(() => (result.value ? savedPercent(result.value.orig, result.value.size) : 0))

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
  let src: PDFDocumentProxy | null = null
  try {
    const { PDFDocument } = await import('pdf-lib')

    const origBytes = new Uint8Array(await file.value.arrayBuffer())
    const origSize = origBytes.byteLength
    src = await openPdfjs(origBytes.slice())
    const out = await PDFDocument.create()
    const { scale, q } = LEVELS[level.value]

    for (let i = 1; i <= src.numPages; i++) {
      if (!isCurrent()) return // пришёл новый файл/уровень — этот прогон уже не нужен
      stage.value = t('ui.pdf.compress.stage', { i, n: src.numPages })
      const page = await src.getPage(i)
      const pts = page.getViewport({ scale: 1 }) // размеры страницы в поинтах
      const jpeg = await renderPageToBlob(page, scale, 'image/jpeg', q)
      const img = await out.embedJpg(new Uint8Array(await jpeg.arrayBuffer()))
      const p = out.addPage([pts.width, pts.height])
      p.drawImage(img, { x: 0, y: 0, width: pts.width, height: pts.height })
    }

    const bytes = await out.save()
    if (!isCurrent()) return
    const size = bytes.byteLength
    if (size >= origSize) {
      // текстовый / уже сжатый PDF — растеризация не помогает
      grew.value = true
    } else {
      result.value = { url: URL.createObjectURL(new Blob([bytes], { type: 'application/pdf' })), orig: origSize, size }
    }
  } catch (err) {
    if (isCurrent()) error.value = pdfErrorMessage(err, t('ui.pdf.errors.compress'), t)
  } finally {
    closePdf(src)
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
    <h1 class="text-3xl sm:text-4xl font-semibold tracking-tight">{{ t('tools.compress-pdf.title') }}</h1>
    <p class="mt-3 text-[color:var(--muted)]">{{ t('tools.compress-pdf.sub') }}</p>

      <DropZone :busy="busy" :has-file="!!file" accept="application/pdf" :cta="t('ui.pdf.common.choosePdf')" :change-label="t('ui.pdf.common.changePdf')" :busy-label="t('ui.pdf.compress.busy')" @file="onFile">
        <div v-if="file" class="mt-6 flex flex-wrap gap-4 items-center justify-center text-sm">
          <label class="flex items-center gap-2">
            {{ t('ui.pdf.compress.level') }}
            <select v-model="level" @change="process" :disabled="busy" class="rounded border border-[color:var(--border)] bg-transparent px-2 py-1">
              <option value="less">{{ t('ui.pdf.compress.less') }}</option>
              <option value="recommended">{{ t('ui.pdf.compress.recommended') }}</option>
              <option value="more">{{ t('ui.pdf.compress.more') }}</option>
              <option value="extreme">{{ t('ui.pdf.compress.extreme') }}</option>
            </select>
          </label>
        </div>
        <p v-if="busy && stage" class="mt-4 text-center text-sm text-[color:var(--muted)]">
          <span class="inline-block w-3.5 h-3.5 rounded-full border-2 border-[color:var(--accent)] border-t-transparent animate-spin align-middle mr-1" />
          {{ stage }}
        </p>
        <p v-if="error" class="mt-4 text-sm error" role="alert">{{ error }}</p>
      </DropZone>

      <div v-if="grew" class="mt-8 text-center rounded-2xl border border-[color:var(--border)] bg-[color:var(--surface)] p-5">
        <p class="text-[color:var(--muted)] text-sm">
          {{ t('ui.pdf.compress.alreadyCompact') }}
        </p>
      </div>

      <div v-if="result" class="mt-8 rounded-2xl border border-[color:var(--border)] bg-[color:var(--surface)] p-5">
        <div class="grid grid-cols-3 gap-4 text-center">
          <div>
            <p class="text-xs text-[color:var(--muted-2)]">{{ t('ui.pdf.compress.original') }}</p>
            <p class="font-semibold">{{ fmtSize(result.orig) }}</p>
          </div>
          <div>
            <p class="text-xs text-[color:var(--muted-2)]">{{ t('ui.pdf.compress.compressed') }}</p>
            <p class="font-semibold text-[color:var(--ok)]">{{ fmtSize(result.size) }}</p>
          </div>
          <div>
            <p class="text-xs text-[color:var(--muted-2)]">{{ t('ui.pdf.compress.saved') }}</p>
            <p class="font-semibold text-[color:var(--ok)]">−{{ saved }}%</p>
          </div>
        </div>
        <!-- сжатие растеризует страницы — предупреждаем честно, это не очевидно -->
        <p class="mt-4 text-center text-sm warn">
          {{ t('ui.pdf.compress.rasterWarning') }}
        </p>
        <div class="mt-5 text-center">
          <a :href="result.url" download="compressed.pdf" class="inline-block rounded-xl btn-accent px-6 py-3 font-semibold transition">
            <Icon name="download" :size="18" :sw="2" class="inline-block align-middle mr-0.5" /> {{ t('ui.pdf.compress.download') }}
          </a>
        </div>
      </div>


    <div class="mt-16 text-[color:var(--muted)]">
      <h2 class="text-xl font-bold text-[color:var(--text)]">{{ t('tools.compress-pdf.howH2') }}</h2>
      <p class="mt-2">{{ t('tools.compress-pdf.howP') }}</p>
      <h2 class="text-xl font-bold text-[color:var(--text)] mt-6">{{ t('tools.compress-pdf.privH2') }}</h2>
      <p class="mt-2">{{ t('tools.compress-pdf.privP') }}</p>
    </div>
  </section>
</template>
