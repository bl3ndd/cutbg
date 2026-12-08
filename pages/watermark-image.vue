<script setup lang="ts">
import { outFileName, uniqueName, errText } from '~/utils/image'
import { decodeImage, encodeCanvas, outputTypeFor, releaseCanvas, scaledNote } from '~/utils/image-canvas'
import { createRunGuard } from '~/utils/run-guard'

const { t } = useI18n()

const files = ref<File[]>([])
// Битмап только первого файла — для превью. Остальные декодируем по одному при
// экспорте: раньше весь батч раскодировался разом и не освобождался (20 фото по
// 12 МП ≈ 1 ГБ памяти — вкладка на телефоне падала).
let previewBmp: ImageBitmap | null = null
const text = ref('© cutbg')
const sizePct = ref(6) // размер шрифта в % от меньшей стороны
const color = ref('#ffffff')
const opacity = ref(0.5)
const position = ref('bottom-right')
const tile = ref(false)
const busy = ref(false)
const error = ref('')
const note = ref('')
const zipUrl = ref<string | null>(null)
const single = ref<{ url: string; name: string } | null>(null)
const preview = ref<HTMLCanvasElement | null>(null)
const runs = createRunGuard()

type Settings = { text: string; sizePct: number; color: string; opacity: number; position: string; tile: boolean }
const settings = (): Settings => ({
  text: text.value,
  sizePct: sizePct.value,
  color: color.value,
  opacity: opacity.value,
  position: position.value,
  tile: tile.value,
})

const POSITIONS = [
  'top-left', 'top-center', 'top-right',
  'center-left', 'center', 'center-right',
  'bottom-left', 'bottom-center', 'bottom-right',
]
// 'top-left' → ключ ui.img.watermark.pos.topLeft
const posLabel = (p: string) => t(`ui.img.watermark.pos.${p.replace(/-(\w)/, (_, c: string) => c.toUpperCase())}`)

// Рисуем картинку + водяной знак на переданный canvas. Настройки — снимком: батч
// рендерится долго, и правка посреди него не должна смешать два варианта в одном zip.
function paint(canvas: HTMLCanvasElement, img: ImageBitmap, o: Settings) {
  canvas.width = img.width
  canvas.height = img.height
  const ctx = canvas.getContext('2d')!
  ctx.clearRect(0, 0, canvas.width, canvas.height)
  ctx.drawImage(img, 0, 0)
  const label = o.text.trim()
  if (!label) return
  const min = Math.min(canvas.width, canvas.height)
  const fs = Math.max(10, Math.round((min * o.sizePct) / 100))
  ctx.font = `bold ${fs}px system-ui, -apple-system, sans-serif`
  ctx.fillStyle = o.color
  ctx.globalAlpha = o.opacity
  ctx.textBaseline = 'middle'
  ctx.textAlign = 'center'
  ctx.shadowColor = 'rgba(0,0,0,.35)'
  ctx.shadowBlur = Math.max(1, fs * 0.06)
  if (o.tile) {
    ctx.save()
    ctx.translate(canvas.width / 2, canvas.height / 2)
    ctx.rotate(-Math.PI / 6)
    ctx.translate(-canvas.width / 2, -canvas.height / 2)
    const stepX = ctx.measureText(label).width + fs * 3
    const stepY = fs * 3.2
    for (let y = -canvas.height; y < canvas.height * 2; y += stepY)
      for (let x = -canvas.width; x < canvas.width * 2; x += stepX) ctx.fillText(label, x, y)
    ctx.restore()
  } else {
    const tw = ctx.measureText(label).width
    const pad = fs * 0.8
    const x = o.position.includes('left')
      ? pad + tw / 2
      : o.position.includes('right')
        ? canvas.width - pad - tw / 2
        : canvas.width / 2
    const y = o.position.includes('top')
      ? pad + fs / 2
      : o.position.includes('bottom')
        ? canvas.height - pad - fs / 2
        : canvas.height / 2
    ctx.fillText(label, x, y)
  }
  ctx.globalAlpha = 1
  ctx.shadowBlur = 0
}

function renderPreview() {
  if (!preview.value || !previewBmp) return
  paint(preview.value, previewBmp, settings())
}

// Перерисовываем превью при любом изменении настроек; готовый результат сбрасываем,
// чтобы кнопка снова стала «Download» и не отдала устаревший файл.
watch([text, sizePct, color, opacity, position, tile], () => {
  runs.cancel()
  busy.value = false
  clearOutputs()
  renderPreview()
})

async function onFiles(fs: File[]) {
  const stale = runs.start()
  busy.value = false
  error.value = ''
  note.value = ''
  clearOutputs()
  previewBmp?.close()
  previewBmp = null
  files.value = []
  try {
    const d = await decodeImage(fs[0])
    if (stale()) return d.bitmap.close()
    previewBmp = d.bitmap
    files.value = fs
  } catch (err: unknown) {
    if (!stale()) error.value = errText(err, t, 'ui.img.common.errRead')
    return
  }
  await nextTick()
  renderPreview()
}

function clearOutputs() {
  if (zipUrl.value) URL.revokeObjectURL(zipUrl.value)
  if (single.value) URL.revokeObjectURL(single.value.url)
  zipUrl.value = null
  single.value = null
}

async function render(file: File, o: Settings): Promise<{ blob: Blob; scaled: string }> {
  const d = await decodeImage(file)
  const c = document.createElement('canvas')
  try {
    paint(c, d.bitmap, o)
    return { blob: await encodeCanvas(c, outputTypeFor(file.type, d.bitmap), 0.92), scaled: scaledNote(d, t) }
  } finally {
    d.bitmap.close()
    releaseCanvas(c)
  }
}

async function download() {
  if (!files.value.length) return
  const stale = runs.start()
  const o = settings()
  const list = files.value
  busy.value = true
  error.value = ''
  note.value = ''
  clearOutputs()
  try {
    if (list.length === 1) {
      const { blob, scaled } = await render(list[0], o)
      if (stale()) return
      note.value = scaled
      single.value = { url: URL.createObjectURL(blob), name: outFileName(list[0].name, '-watermarked', blob.type) }
    } else {
      const JSZip = (await import('jszip')).default
      const zip = new JSZip()
      const used = new Set<string>()
      for (const f of list) {
        const { blob, scaled } = await render(f, o)
        if (stale()) return
        if (scaled) note.value = t('ui.img.common.downscaledMany')
        zip.file(uniqueName(outFileName(f.name, '-watermarked', blob.type), used), blob)
      }
      const zb = await zip.generateAsync({ type: 'blob' })
      if (stale()) return
      zipUrl.value = URL.createObjectURL(zb)
    }
  } catch (err: unknown) {
    if (!stale()) error.value = errText(err, t, 'ui.img.common.errGeneric')
  } finally {
    if (!stale()) busy.value = false
  }
}
</script>

<template>
  <section class="mx-auto max-w-3xl px-4 pt-12">
    <h1 class="text-3xl sm:text-4xl font-semibold tracking-tight">{{ t('tools.watermark-image.title') }}</h1>
    <p class="mt-3 text-[color:var(--muted)]">{{ t('tools.watermark-image.sub') }}</p>

      <DropZone :busy="busy" :has-file="!!files.length" multiple :cta="t('ui.img.common.chooseImages')" :change-label="t('ui.img.watermark.changeImages')" :busy-label="t('ui.img.watermark.rendering')" @files="onFiles">
        <div v-if="files.length" class="mt-6 grid gap-4 text-sm">
          <label class="flex items-center gap-2">
            {{ t('ui.img.watermark.text') }}
            <input v-model="text" :disabled="busy" type="text" maxlength="60" :placeholder="t('ui.img.watermark.placeholder')"
              class="flex-1 rounded border border-[color:var(--border)] bg-transparent px-2 py-1" />
          </label>
          <div class="flex flex-wrap gap-4 items-center">
            <label class="flex items-center gap-2">
              {{ t('ui.img.watermark.size') }}
              <input v-model.number="sizePct" :disabled="busy" type="range" min="2" max="16" step="0.5" />
              <span class="tabular-nums w-8">{{ sizePct }}%</span>
            </label>
            <label class="flex items-center gap-2">
              {{ t('ui.img.watermark.opacity') }}
              <input v-model.number="opacity" :disabled="busy" type="range" min="0.1" max="1" step="0.05" />
              <span class="tabular-nums w-8">{{ Math.round(opacity * 100) }}%</span>
            </label>
            <label class="flex items-center gap-2">
              {{ t('ui.img.watermark.color') }}
              <input v-model="color" :disabled="busy" type="color" class="w-8 h-8 rounded border border-[color:var(--border)] cursor-pointer" />
            </label>
          </div>
          <div class="flex flex-wrap gap-4 items-center">
            <label class="flex items-center gap-2">
              {{ t('ui.img.watermark.position') }}
              <select v-model="position" :disabled="tile || busy" class="rounded border border-[color:var(--border)] bg-transparent px-2 py-1 disabled:opacity-40">
                <option v-for="p in POSITIONS" :key="p" :value="p">{{ posLabel(p) }}</option>
              </select>
            </label>
            <label class="flex items-center gap-2">
              <input v-model="tile" :disabled="busy" type="checkbox" /> {{ t('ui.img.watermark.tile') }}
            </label>
          </div>
        </div>
        <p v-if="note" class="mt-4 text-sm warn">{{ note }}</p>
        <p v-if="error" class="mt-4 text-sm error" role="alert">{{ error }}</p>
      </DropZone>

      <div v-if="files.length" class="mt-8 rounded-2xl border border-[color:var(--border)] bg-[color:var(--surface)] p-4">
        <p class="text-xs text-[color:var(--muted-2)] mb-2 text-center">
          {{ files.length > 1 ? t('ui.img.watermark.previewOf', { n: files.length }) : t('ui.img.watermark.preview') }}
        </p>
        <canvas ref="preview" class="max-h-80 w-auto mx-auto rounded-lg" style="max-width: 100%; height: auto" />
        <div class="mt-5 text-center">
          <button
            v-if="!single && !zipUrl" @click="download" :disabled="busy"
            class="inline-block rounded-xl btn-accent px-6 py-3 font-semibold transition disabled:opacity-50"
          >
            {{ busy ? t('ui.img.watermark.rendering') : files.length > 1 ? t('ui.img.watermark.applyZip', { n: files.length }) : t('ui.img.common.download') }}
          </button>
          <a v-else-if="single" :href="single.url" :download="single.name"
            class="inline-block rounded-xl btn-accent px-6 py-3 font-semibold transition">
            <Icon name="download" :size="18" :sw="2" class="inline-block align-middle mr-0.5" /> {{ t('ui.img.common.download') }}
          </a>
          <a v-else-if="zipUrl" :href="zipUrl" download="watermarked.zip"
            class="inline-block rounded-xl btn-accent px-6 py-3 font-semibold transition">
            <Icon name="download" :size="18" :sw="2" class="inline-block align-middle mr-0.5" /> {{ t('common.downloadZip') }}
          </a>
        </div>
      </div>



    <div class="mt-16 text-[color:var(--muted)]">
      <h2 class="text-xl font-bold text-[color:var(--text)]">{{ t('tools.watermark-image.howH2') }}</h2>
      <p class="mt-2">{{ t('tools.watermark-image.howP') }}</p>
      <h2 class="text-xl font-bold text-[color:var(--text)] mt-6">{{ t('tools.watermark-image.privH2') }}</h2>
      <p class="mt-2">{{ t('tools.watermark-image.privP') }}</p>
    </div>
  </section>
</template>
