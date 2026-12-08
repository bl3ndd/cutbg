<script setup lang="ts">
import { createPdfRunGuard, loadEditablePdf, pdfErrorMessage } from '~/utils/pdf'

const { t } = useI18n()

const file = ref<File | null>(null)
const angle = ref(90) // 90 / 180 / 270 по часовой
const busy = ref(false)
const error = ref('')
const outUrl = ref<string | null>(null)
const total = ref(0)

function clearOut() {
  if (outUrl.value) URL.revokeObjectURL(outUrl.value)
  outUrl.value = null
}

const runs = createPdfRunGuard()

async function process() {
  if (!file.value) return
  const isCurrent = runs.start()
  busy.value = true
  error.value = ''
  clearOut()
  try {
    const { degrees } = await import('pdf-lib')
    const src = await loadEditablePdf(await file.value.arrayBuffer())
    if (!isCurrent()) return
    total.value = src.getPageCount()
    src.getPages().forEach((p) => {
      const current = p.getRotation().angle
      p.setRotation(degrees((current + angle.value) % 360))
    })
    const bytes = await src.save()
    if (!isCurrent()) return // пока сохраняли, пришёл новый файл/угол
    outUrl.value = URL.createObjectURL(new Blob([bytes], { type: 'application/pdf' }))
  } catch (err) {
    if (isCurrent()) error.value = pdfErrorMessage(err, t('ui.pdf.errors.rotate'), t)
  } finally {
    if (isCurrent()) busy.value = false
  }
}

async function onFile(f: File) {
  // новый файл отменяет текущий прогон, даже если он окажется не PDF
  runs.start()
  busy.value = false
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
    <h1 class="text-3xl sm:text-4xl font-semibold tracking-tight">{{ t('tools.rotate-pdf.title') }}</h1>
    <p class="mt-3 text-[color:var(--muted)]">{{ t('tools.rotate-pdf.sub') }}</p>

      <DropZone :busy="busy" :has-file="!!file" accept="application/pdf" :cta="t('ui.pdf.common.choosePdf')" :change-label="t('ui.pdf.common.changePdf')" :busy-label="t('ui.pdf.rotate.busy')" @file="onFile">
        <div v-if="file" class="mt-6 flex flex-wrap gap-4 items-center justify-center text-sm">
          <span class="text-[color:var(--muted-2)]">{{ t('ui.pdf.common.pageCount', { n: total }) }}</span>
          <label class="flex items-center gap-2">
            {{ t('ui.pdf.rotate.rotate') }}
            <select v-model.number="angle" @change="process" :disabled="busy" class="rounded border border-[color:var(--border)] bg-transparent px-2 py-1">
              <option :value="90">{{ t('ui.pdf.rotate.right') }}</option>
              <option :value="180">180°</option>
              <option :value="270">{{ t('ui.pdf.rotate.left') }}</option>
            </select>
          </label>
        </div>
        <p v-if="error" class="mt-4 text-sm error" role="alert">{{ error }}</p>
      </DropZone>

      <div v-if="outUrl" class="mt-8 text-center rounded-2xl border border-[color:var(--border)] bg-[color:var(--surface)] p-5">
        <i18n-t keypath="ui.pdf.rotate.result" tag="p" class="text-[color:var(--muted)] text-sm" scope="global">
          <template #n>{{ total }}</template>
          <template #angle><span class="font-semibold text-[color:var(--ok)]">{{ angle }}°</span></template>
        </i18n-t>
        <a :href="outUrl" download="rotated.pdf" class="inline-block mt-4 rounded-xl btn-accent px-6 py-3 font-semibold transition">
          <Icon name="download" :size="18" :sw="2" class="inline-block align-middle mr-0.5" /> {{ t('ui.pdf.common.downloadPdf') }}
        </a>
      </div>

    <div class="mt-16 text-[color:var(--muted)]">
      <h2 class="text-xl font-bold text-[color:var(--text)]">{{ t('tools.rotate-pdf.howH2') }}</h2>
      <p class="mt-2">{{ t('tools.rotate-pdf.howP') }}</p>
      <h2 class="text-xl font-bold text-[color:var(--text)] mt-6">{{ t('tools.rotate-pdf.privH2') }}</h2>
      <p class="mt-2">{{ t('tools.rotate-pdf.privP') }}</p>
    </div>
  </section>
</template>
