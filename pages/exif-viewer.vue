<script setup lang="ts">
import { toCanvasReadable } from '~/utils/heic'
import { createRunGuard } from '~/utils/run-guard'

const { t, locale } = useI18n()
const localePath = useLocalePath()

type Row = { icon: string; label: string; value: string }

const file = ref<File | null>(null)
const previewUrl = ref<string | null>(null)
const rows = ref<Row[]>([])
const gps = ref<{ lat: number; lon: number } | null>(null)
const scanned = ref(false)
const busy = ref(false)
const error = ref('')
// HEIC-превью декодится секунды — старый файл не должен дописать отчёт поверх нового
const runs = createRunGuard()

function buildList(d: Record<string, any>, w: number, h: number): Row[] {
  const out: Row[] = []
  if (w && h) out.push({ icon: 'resize-image', label: t('ui.img.meta.dimensions'), value: `${w} × ${h} px` })
  const cam = [d.Make, d.Model].filter(Boolean).join(' ')
  if (cam) out.push({ icon: 'camera', label: t('ui.img.meta.camera'), value: cam })
  if (d.LensModel) out.push({ icon: 'aperture', label: t('ui.img.meta.lens'), value: String(d.LensModel) })
  const date = d.DateTimeOriginal || d.CreateDate || d.ModifyDate
  if (date) out.push({ icon: 'clock', label: t('ui.img.meta.dateTaken'), value: new Date(date).toLocaleString(locale.value) })
  const exp: string[] = []
  if (d.FNumber) exp.push(`f/${d.FNumber}`)
  if (d.ExposureTime) exp.push(d.ExposureTime < 1 ? `1/${Math.round(1 / d.ExposureTime)}s` : `${d.ExposureTime}s`)
  if (d.ISO) exp.push(`ISO ${d.ISO}`)
  if (d.FocalLength) exp.push(`${Math.round(d.FocalLength)}mm`)
  if (exp.length) out.push({ icon: 'gear', label: t('ui.img.meta.exposure'), value: exp.join(' · ') })
  if (d.Software) out.push({ icon: 'chip', label: t('ui.img.meta.software'), value: String(d.Software) })
  if (d.Orientation) out.push({ icon: 'compass', label: t('ui.img.meta.orientation'), value: String(d.Orientation) })
  const rights = [d.Artist, d.Copyright].filter(Boolean).join(' · ')
  if (rights) out.push({ icon: 'copyright', label: t('ui.img.meta.author'), value: rights })
  return out
}

async function onFile(f: File) {
  const stale = runs.start()
  error.value = ''
  scanned.value = false
  rows.value = []
  gps.value = null
  file.value = f
  busy.value = true
  try {
    // HEIC браузер не отрисует, поэтому превью берём из декодера. Сам EXIF читаем
    // из оригинала: перекодирование стирает ровно то, что тула показывает.
    const preview = await toCanvasReadable(f).catch(() => f)
    if (stale()) return
    if (previewUrl.value) URL.revokeObjectURL(previewUrl.value)
    previewUrl.value = URL.createObjectURL(preview)
    let w = 0
    let h = 0
    try {
      const bmp = await createImageBitmap(preview)
      w = bmp.width
      h = bmp.height
      bmp.close?.()
    } catch {}
    const exifr = (await import('exifr')).default
    const d = (await exifr.parse(f, true).catch(() => null)) || {}
    if (stale()) return
    if (d.latitude != null && d.longitude != null) gps.value = { lat: d.latitude, lon: d.longitude }
    rows.value = buildList(d, w, h)
  } catch {
    if (!stale()) error.value = t('ui.img.common.errRead')
  } finally {
    if (!stale()) {
      busy.value = false
      scanned.value = true
    }
  }
}
</script>

<template>
  <section class="mx-auto max-w-3xl px-4 pt-12">
    <h1 class="text-3xl sm:text-4xl font-semibold tracking-tight">{{ t('tools.exif-viewer.title') }}</h1>
    <p class="mt-3 text-[color:var(--muted)]">{{ t('tools.exif-viewer.sub') }}</p>

      <DropZone :busy="busy" :has-file="!!file" :decode="false" :cta="t('ui.img.common.chooseImage')" :change-label="t('common.changeImage')" :busy-label="t('ui.img.meta.reading')" @file="onFile">
        <p v-if="error" class="mt-4 text-sm error" role="alert">{{ error }}</p>
      </DropZone>

      <div v-if="scanned && !error" class="mt-8 grid gap-4 sm:grid-cols-[auto_1fr] items-start">
        <figure v-if="previewUrl" class="rounded-2xl border border-[color:var(--border)] bg-[color:var(--surface)] p-3">
          <img :src="previewUrl" class="max-h-56 mx-auto object-contain rounded-lg" />
        </figure>

        <div>
          <div v-if="rows.length" class="rounded-2xl border border-[color:var(--border)] bg-[color:var(--surface)] divide-y divide-[color:var(--border)]">
            <div v-for="r in rows" :key="r.label" class="flex items-start gap-3 p-3">
              <Icon :name="r.icon" :size="17" :sw="1.9" class="mt-0.5 shrink-0 text-[color:var(--accent)]" />
              <div class="min-w-0">
                <p class="text-xs text-[color:var(--muted-2)]">{{ r.label }}</p>
                <p class="text-sm font-medium text-[color:var(--text)] break-words">{{ r.value }}</p>
              </div>
            </div>
            <div v-if="gps" class="flex items-start gap-3 p-3">
              <Icon name="location" :size="17" :sw="1.9" class="mt-0.5 shrink-0 text-[color:var(--danger)]" />
              <div class="min-w-0">
                <p class="text-xs text-[color:var(--muted-2)]">{{ t('ui.img.meta.gps') }}</p>
                <p class="text-sm font-medium text-[color:var(--text)]">{{ gps.lat.toFixed(5) }}, {{ gps.lon.toFixed(5) }}</p>
                <a :href="`https://www.openstreetmap.org/?mlat=${gps.lat}&mlon=${gps.lon}#map=15/${gps.lat}/${gps.lon}`" target="_blank" rel="noopener" class="text-xs text-[color:var(--accent)] hover:underline">{{ t('ui.img.meta.viewMap') }}</a>
              </div>
            </div>
          </div>
          <div v-else class="rounded-2xl border border-[color:var(--border)] bg-[color:var(--surface)] p-5 text-center text-sm text-[color:var(--muted)]">
            {{ t('ui.img.meta.noExif') }}
          </div>
          <i18n-t v-if="rows.length" keypath="ui.img.meta.stripHint" tag="p" scope="global" class="mt-3 text-xs text-[color:var(--muted-2)]">
            <template #link><NuxtLink :to="localePath('/remove-metadata')" class="text-[color:var(--accent)] hover:underline">{{ t('ui.img.meta.removeLink') }}</NuxtLink></template>
          </i18n-t>
        </div>
      </div>


    <div class="mt-16 text-[color:var(--muted)]">
      <h2 class="text-xl font-bold text-[color:var(--text)]">{{ t('tools.exif-viewer.howH2') }}</h2>
      <p class="mt-2">{{ t('tools.exif-viewer.howP') }}</p>
      <h2 class="text-xl font-bold text-[color:var(--text)] mt-6">{{ t('tools.exif-viewer.privH2') }}</h2>
      <p class="mt-2">{{ t('tools.exif-viewer.privP') }}</p>
    </div>
  </section>
</template>
