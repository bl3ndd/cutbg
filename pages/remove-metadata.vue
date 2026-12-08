<script setup lang="ts">
import { outFileName, errText } from '~/utils/image'
import { EXIFR_ALL, metaTagCount, metaTags } from '~/utils/image-meta'
import { decodeImage, encodeCanvas, outputTypeFor, releaseCanvas, scaledNote } from '~/utils/image-canvas'
import { toCanvasReadable } from '~/utils/heic'
import { createRunGuard } from '~/utils/run-guard'

const { t, locale } = useI18n()

type Row = { icon: string; label: string; value: string }

const originalFile = ref<File | null>(null)
const result = ref<{ url: string; size: number; type: string } | null>(null)
const foundList = ref<Row[]>([])
const tagCount = ref(0)
const verified = ref<boolean | null>(null) // null = не проверяли, true = подтверждённо чисто
const busy = ref(false)
const error = ref('')
const note = ref('')
const runs = createRunGuard()

// Достаём человекочитаемые строки из распарсенного EXIF.
function buildList(d: Record<string, any>): Row[] {
  const rows: Row[] = []
  if (d.latitude != null && d.longitude != null)
    rows.push({ icon: 'location', label: t('ui.img.meta.gps'), value: `${d.latitude.toFixed(5)}, ${d.longitude.toFixed(5)}` })
  const cam = [d.Make, d.Model].filter(Boolean).join(' ')
  if (cam) rows.push({ icon: 'camera', label: t('ui.img.meta.camera'), value: cam })
  if (d.LensModel) rows.push({ icon: 'aperture', label: t('ui.img.meta.lens'), value: String(d.LensModel) })
  const date = d.DateTimeOriginal || d.CreateDate || d.ModifyDate
  if (date) rows.push({ icon: 'clock', label: t('ui.img.meta.dateTaken'), value: new Date(date).toLocaleString(locale.value) })
  if (d.Software) rows.push({ icon: 'chip', label: t('ui.img.meta.software'), value: String(d.Software) })
  const exp: string[] = []
  if (d.FNumber) exp.push(`f/${d.FNumber}`)
  if (d.ExposureTime) exp.push(d.ExposureTime < 1 ? `1/${Math.round(1 / d.ExposureTime)}s` : `${d.ExposureTime}s`)
  if (d.ISO) exp.push(`ISO ${d.ISO}`)
  if (d.FocalLength) exp.push(`${Math.round(d.FocalLength)}mm`)
  if (exp.length) rows.push({ icon: 'gear', label: t('ui.img.meta.exposure'), value: exp.join(' · ') })
  if (d.Orientation) rows.push({ icon: 'compass', label: t('ui.img.meta.orientation'), value: String(d.Orientation) })
  const rights = [d.Artist, d.Copyright].filter(Boolean).join(' · ')
  if (rights) rows.push({ icon: 'copyright', label: t('ui.img.meta.author'), value: rights })
  return rows
}

async function strip(exifr: any, file: File, stale: () => boolean) {
  // HEIC читаем как есть (exifr понимает его напрямую), а для перерисовки —
  // раскодированная копия: DropZone здесь с :decode="false", иначе отчёт строился
  // по уже перекодированному JPEG и всегда говорил «файл был чистым».
  const readable = await toCanvasReadable(file)
  const d = await decodeImage(readable)
  const c = document.createElement('canvas')
  try {
    c.width = d.width
    c.height = d.height
    c.getContext('2d')!.drawImage(d.bitmap, 0, 0)
    const blob = await encodeCanvas(c, outputTypeFor(readable.type, d.bitmap), 0.95)
    // Перепроверяем результат: в чистом файле не должно остаться ни одного тега.
    const leftover = await exifr.parse(blob, EXIFR_ALL).catch(() => null)
    if (stale()) return
    note.value = scaledNote(d, t)
    if (result.value) URL.revokeObjectURL(result.value.url)
    result.value = { url: URL.createObjectURL(blob), size: blob.size, type: blob.type }
    verified.value = metaTagCount(leftover) === 0
  } finally {
    d.bitmap.close()
    releaseCanvas(c)
  }
}

async function onFile(file: File) {
  const stale = runs.start()
  originalFile.value = file
  if (result.value) URL.revokeObjectURL(result.value.url)
  result.value = null
  foundList.value = []
  tagCount.value = 0
  verified.value = null
  error.value = ''
  note.value = ''
  busy.value = true
  try {
    const exifr = (await import('exifr')).default
    // Считаем только настоящие метаданные: служебные поля формата (JFIF, PNG IHDR)
    // есть в любом файле и раньше раздували счётчик.
    const segs = await exifr.parse(file, EXIFR_ALL).catch(() => null)
    if (stale()) return
    tagCount.value = metaTagCount(segs)
    if (tagCount.value) foundList.value = buildList(metaTags(segs))
    // Перерисовка в canvas выкидывает EXIF/GPS/прочее (canvas их не сохраняет).
    await strip(exifr, file, stale)
  } catch (err: unknown) {
    if (!stale()) error.value = errText(err, t, 'ui.img.common.errProcess')
  } finally {
    if (!stale()) busy.value = false
  }
}

const downloadName = computed(() =>
  result.value ? outFileName(originalFile.value?.name || 'image', '-clean', result.value.type) : '',
)
</script>

<template>
  <section class="mx-auto max-w-3xl px-4 pt-12">
    <h1 class="text-3xl sm:text-4xl font-semibold tracking-tight">{{ $t('tools.remove-metadata.title') }}</h1>
    <p class="mt-3 text-[color:var(--muted)]">
      {{ $t('tools.remove-metadata.sub') }}
    </p>

      <DropZone
        :busy="busy" :has-file="!!originalFile" :decode="false" :cta="t('tools.remove-metadata.cta')" :busy-label="t('tools.remove-metadata.busy')"
        :change-label="t('ui.img.common.chooseAnother')" :hint="t('ui.img.meta.hint')" @file="onFile"
      >
        <p v-if="note" class="mt-4 text-sm warn">{{ note }}</p>
        <p v-if="error" class="mt-4 text-sm error" role="alert">{{ error }}</p>
      </DropZone>

      <div v-if="result" class="mt-8 rounded-2xl border border-[color:var(--border)] bg-[color:var(--surface)] p-5">
        <!-- Что нашли и удалили -->
        <div v-if="foundList.length">
          <i18n-t keypath="ui.img.meta.found" tag="p" scope="global" class="text-[color:var(--text)] font-semibold">
            <template #n><span class="text-[color:var(--accent)]">{{ tagCount }}</span></template>
          </i18n-t>
          <ul class="mt-3 divide-y divide-[color:var(--border)] border border-[color:var(--border)] rounded-lg overflow-hidden">
            <li v-for="row in foundList" :key="row.label" class="flex items-center gap-3 px-3 py-2 text-sm">
              <span class="flex items-center gap-2 text-[color:var(--muted)] w-40 shrink-0">
                <Icon :name="row.icon" :size="16" :sw="1.8" class="text-[color:var(--muted-2)] shrink-0" />{{ row.label }}
              </span>
              <span class="font-mono text-[color:var(--text)] line-through decoration-[color:var(--danger)]">{{ row.value }}</span>
              <span class="ml-auto text-xs font-medium error">{{ t('ui.img.meta.removed') }}</span>
            </li>
          </ul>
        </div>
        <i18n-t v-else-if="tagCount" keypath="ui.img.meta.foundPlain" tag="p" scope="global" class="text-[color:var(--muted)] text-sm">
          <template #n><span class="font-semibold text-[color:var(--accent)]">{{ tagCount }}</span></template>
        </i18n-t>
        <p v-else class="text-[color:var(--muted)] text-sm">
          {{ t('ui.img.meta.alreadyClean') }}
        </p>

        <!-- Подтверждение чистоты итогового файла -->
        <p
          v-if="verified"
          class="mt-4 flex items-center gap-2 rounded-lg bg-[color:var(--surface-2)] px-3 py-2 text-sm font-medium text-[color:var(--ok)]"
        >
          <Icon name="check" :size="16" :sw="2.4" class="shrink-0" />
          <i18n-t keypath="ui.img.meta.verified" tag="span" scope="global"><template #n><strong>0</strong></template></i18n-t>
        </p>

        <div class="mt-5 text-center border-t border-[color:var(--border)] pt-5">
          <img :src="result.url" class="max-h-64 mx-auto object-contain rounded-lg" />
          <a
            :href="result.url" :download="downloadName"
            class="inline-block mt-5 rounded-xl btn-accent px-6 py-3 font-semibold transition"
          >
            <Icon name="download" :size="18" :sw="2" class="inline-block align-middle mr-0.5" /> {{ t('tools.remove-metadata.download') }}
          </a>
        </div>
      </div>


    <div class="mt-16 text-[color:var(--muted)]">
      <h2 class="text-xl font-bold text-[color:var(--text)]">{{ $t('tools.remove-metadata.howH2') }}</h2>
      <p class="mt-2">
        {{ $t('tools.remove-metadata.howP') }}
      </p>
      <h2 class="text-xl font-bold text-[color:var(--text)] mt-6">{{ $t('tools.remove-metadata.privH2') }}</h2>
      <p class="mt-2">
        {{ $t('tools.remove-metadata.privP') }}
      </p>
    </div>
  </section>
</template>
