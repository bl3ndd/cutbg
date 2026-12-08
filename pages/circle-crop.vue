<script setup lang="ts">
import { outFileName, errText } from '~/utils/image'
import { decodeImage, encodeCanvas, releaseCanvas, scaledNote } from '~/utils/image-canvas'
import { createRunGuard } from '~/utils/run-guard'

const { t } = useI18n()

const result = ref<{ url: string; size: number } | null>(null)
const busy = ref(false)
const error = ref('')
const note = ref('')
const downloadName = ref('circle.png')
const runs = createRunGuard()

async function onFile(file: File) {
  const stale = runs.start()
  busy.value = true
  error.value = ''
  note.value = ''
  if (result.value) URL.revokeObjectURL(result.value.url)
  result.value = null
  let bmp: ImageBitmap | null = null
  const c = document.createElement('canvas')
  try {
    const d = await decodeImage(file)
    bmp = d.bitmap
    const size = Math.min(bmp.width, bmp.height)
    c.width = size
    c.height = size
    const ctx = c.getContext('2d')!
    ctx.beginPath()
    ctx.arc(size / 2, size / 2, size / 2, 0, Math.PI * 2)
    ctx.closePath()
    ctx.clip()
    ctx.drawImage(bmp, (bmp.width - size) / 2, (bmp.height - size) / 2, size, size, 0, 0, size, size)
    // Круг — это прозрачные углы, поэтому всегда PNG
    const blob = await encodeCanvas(c, 'image/png')
    if (stale()) return
    note.value = scaledNote(d, t)
    downloadName.value = outFileName(file.name, '-circle', blob.type)
    result.value = { url: URL.createObjectURL(blob), size }
  } catch (e: unknown) {
    if (!stale()) error.value = errText(e, t, 'ui.img.crop.errCrop')
  } finally {
    bmp?.close()
    releaseCanvas(c)
    if (!stale()) busy.value = false
  }
}
</script>

<template>
  <section class="mx-auto max-w-3xl px-4 pt-12">
    <h1 class="text-3xl sm:text-4xl font-semibold tracking-tight">{{ t('tools.circle-crop.title') }}</h1>
    <p class="mt-3 text-[color:var(--muted)]">{{ t('tools.circle-crop.sub') }}</p>

      <DropZone :busy="busy" :has-file="!!result" :cta="t('ui.img.common.chooseImage')" :change-label="t('common.changeImage')" :busy-label="t('tools.crop-image.busy')" @file="onFile">
        <p v-if="note" class="mt-4 text-sm warn">{{ note }}</p>
        <p v-if="error" class="mt-4 text-sm error" role="alert">{{ error }}</p>
      </DropZone>

      <div v-if="result" class="mt-8 text-center rounded-2xl border border-[color:var(--border)] p-5"
        style="background-image: conic-gradient(#eee 25%, #fff 0 50%, #eee 0 75%, #fff 0); background-size: 20px 20px">
        <img :src="result.url" class="max-h-72 mx-auto object-contain" />
        <a
          :href="result.url" :download="downloadName"
          class="inline-block mt-5 rounded-xl btn-accent px-6 py-3 font-semibold transition"
        >
          <Icon name="download" :size="18" :sw="2" class="inline-block align-middle mr-0.5" /> {{ t('ui.img.common.downloadPng') }}
        </a>
      </div>



    <div class="mt-16 text-[color:var(--muted)]">
      <h2 class="text-xl font-bold text-[color:var(--text)]">{{ t('tools.circle-crop.howH2') }}</h2>
      <p class="mt-2">{{ t('tools.circle-crop.howP') }}</p>
      <h2 class="text-xl font-bold text-[color:var(--text)] mt-6">{{ t('tools.circle-crop.privH2') }}</h2>
      <p class="mt-2">{{ t('tools.circle-crop.privP') }}</p>
    </div>
  </section>
</template>
