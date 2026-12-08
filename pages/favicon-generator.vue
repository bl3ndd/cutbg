<script setup lang="ts">
import { containDims } from '~/utils/image'
import { encodeIco } from '~/utils/ico'
import { decodeImage } from '~/utils/image-canvas'
import { createRunGuard } from '~/utils/run-guard'
import { errText, I18nError } from '~/utils/image'

const { t } = useI18n()

const SIZES = [16, 32, 48, 180, 192, 512]
const NAMES: Record<number, string> = {
  16: 'favicon-16x16.png',
  32: 'favicon-32x32.png',
  48: 'favicon-48x48.png',
  180: 'apple-touch-icon.png',
  192: 'android-chrome-192x192.png',
  512: 'android-chrome-512x512.png',
}

const busy = ref(false)
const error = ref('')
const zipUrl = ref<string | null>(null)
const previews = ref<{ size: number; url: string }[]>([])
// iOS кладёт прозрачные области apple-touch-icon на чёрный — иконка должна быть
// непрозрачной, поэтому подложка обязательна (по умолчанию белая).
const appleBg = ref('#ffffff')
const lastFile = ref<File | null>(null)
const runs = createRunGuard()

const MANIFEST = JSON.stringify(
  {
    icons: [
      { src: '/android-chrome-192x192.png', sizes: '192x192', type: 'image/png' },
      { src: '/android-chrome-512x512.png', sizes: '512x512', type: 'image/png' },
    ],
  },
  null,
  2,
)

const SNIPPET = `<link rel="icon" href="/favicon.ico" sizes="any">
<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png">
<link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png">
<link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">`

function renderSize(img: ImageBitmap, size: number, bg?: string): Promise<Blob> {
  const c = document.createElement('canvas')
  c.width = size
  c.height = size
  const ctx = c.getContext('2d')!
  const { w, h } = containDims(img.width, img.height, size, size)
  ctx.clearRect(0, 0, size, size)
  if (bg) {
    ctx.fillStyle = bg
    ctx.fillRect(0, 0, size, size)
  }
  ctx.imageSmoothingQuality = 'high'
  ctx.drawImage(img, (size - w) / 2, (size - h) / 2, w, h)
  return new Promise((res, rej) =>
    c.toBlob((b) => (b ? res(b) : rej(new I18nError('Could not generate favicons.', 'ui.img.favicon.errGenerate'))), 'image/png'),
  )
}

async function onFile(file: File) {
  const stale = runs.start()
  lastFile.value = file
  busy.value = true
  error.value = ''
  previews.value.forEach((p) => URL.revokeObjectURL(p.url))
  previews.value = []
  if (zipUrl.value) URL.revokeObjectURL(zipUrl.value)
  zipUrl.value = null
  let img: ImageBitmap | null = null
  try {
    // SVG-логотип растеризуем сразу в 1024 — с запасом для 512px-иконки
    img = (await decodeImage(file, { svgSize: 1024 })).bitmap
    const JSZip = (await import('jszip')).default
    const zip = new JSZip()
    const icoParts: { size: number; png: Uint8Array }[] = []
    const shown: { size: number; url: string }[] = []
    for (const size of SIZES) {
      const blob = await renderSize(img, size, size === 180 ? appleBg.value : undefined)
      zip.file(NAMES[size], blob)
      if ([16, 32, 48].includes(size)) icoParts.push({ size, png: new Uint8Array(await blob.arrayBuffer()) })
      if ([32, 180, 512].includes(size)) shown.push({ size, url: URL.createObjectURL(blob) })
    }
    zip.file('favicon.ico', encodeIco(icoParts))
    zip.file('site.webmanifest', MANIFEST)
    zip.file('README-favicon.html', SNIPPET)
    const zipBlob = await zip.generateAsync({ type: 'blob' })
    if (stale()) {
      shown.forEach((p) => URL.revokeObjectURL(p.url))
      return
    }
    previews.value = shown
    zipUrl.value = URL.createObjectURL(zipBlob)
  } catch (err: unknown) {
    if (!stale()) error.value = errText(err, t, 'ui.img.favicon.errGenerate')
  } finally {
    img?.close()
    if (!stale()) busy.value = false
  }
}

function onBg() {
  if (lastFile.value) onFile(lastFile.value)
}
</script>

<template>
  <section class="mx-auto max-w-3xl px-4 pt-12">
    <h1 class="text-3xl sm:text-4xl font-semibold tracking-tight">{{ $t('tools.favicon-generator.title') }}</h1>
    <p class="mt-3 text-[color:var(--muted)]">
      {{ $t('tools.favicon-generator.sub') }}
    </p>

      <DropZone
        :busy="busy" :has-file="!!zipUrl" :cta="t('tools.favicon-generator.cta')" :busy-label="t('tools.favicon-generator.busy')"
        :change-label="t('ui.img.common.chooseAnother')" :hint="t('ui.img.favicon.hint')" @file="onFile"
      >
        <label class="mt-5 inline-flex items-center gap-2 text-sm text-[color:var(--muted)]">
          {{ t('ui.img.favicon.appleBg') }}
          <input v-model="appleBg" type="color" :disabled="busy" @change="onBg" class="w-8 h-8 rounded border border-[color:var(--border)] cursor-pointer" />
        </label>
        <p v-if="error" class="mt-4 text-sm error" role="alert">{{ error }}</p>
      </DropZone>

      <div v-if="zipUrl" class="mt-8 text-center rounded-2xl border border-[color:var(--border)] bg-[color:var(--surface)] p-5">
        <div class="flex items-end justify-center gap-6">
          <figure v-for="p in previews" :key="p.size" class="text-center">
            <img :src="p.url" :width="Math.min(p.size, 96)" :height="Math.min(p.size, 96)" class="mx-auto rounded" />
            <figcaption class="mt-1 text-xs text-[color:var(--muted-2)]">{{ p.size }}px</figcaption>
          </figure>
        </div>
        <a
          :href="zipUrl" download="favicons.zip"
          class="inline-block mt-6 rounded-xl btn-accent px-6 py-3 font-semibold transition"
        >
          <Icon name="download" :size="18" :sw="2" class="inline-block align-middle mr-0.5" /> {{ t('tools.favicon-generator.download') }}
        </a>
        <p class="mt-3 text-xs text-[color:var(--muted-2)]">
          {{ t('ui.img.favicon.includes') }}
        </p>
      </div>


    <div class="mt-16 text-[color:var(--muted)]">
      <h2 class="text-xl font-bold text-[color:var(--text)]">{{ $t('tools.favicon-generator.howH2') }}</h2>
      <p class="mt-2">
        {{ $t('tools.favicon-generator.howP') }}
      </p>
      <h2 class="text-xl font-bold text-[color:var(--text)] mt-6">{{ $t('tools.favicon-generator.privH2') }}</h2>
      <p class="mt-2">{{ $t('tools.favicon-generator.privP') }}</p>
    </div>
  </section>
</template>
