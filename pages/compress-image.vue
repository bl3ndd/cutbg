<script setup lang="ts">
import { fmtSize, savedPercent, outFileName, uniqueName, errText } from '~/utils/image'
import { canEncode, decodeImage } from '~/utils/image-canvas'
import { compressToSize, sizeOutputType } from '~/utils/image-compress'
import { createRunGuard } from '~/utils/run-guard'
import { compressPresets } from '~/utils/presets'

const localePath = useLocalePath()
const { t } = useI18n()
const { compressLabel } = usePresetText()

const files = ref<File[]>([])
const results = ref<{ name: string; out: string; url: string; origSize: number; newSize: number; fits: boolean }[]>([])
const zipUrl = ref<string | null>(null)
const quality = ref(0.7)
const maxDim = ref(0)
const mode = ref<'quality' | 'size'>('quality')
const targetKB = ref(200)
const busy = ref(false)
const error = ref('')
const runs = createRunGuard()

const totalSaved = computed(() =>
  savedPercent(
    results.value.reduce((n, r) => n + r.origSize, 0),
    results.value.reduce((n, r) => n + r.newSize, 0),
  ),
)
const missed = computed(() => results.value.filter((r) => !r.fits))

function clearResults() {
  results.value.forEach((r) => URL.revokeObjectURL(r.url))
  results.value = []
  if (zipUrl.value) URL.revokeObjectURL(zipUrl.value)
  zipUrl.value = null
}

function outName(name: string, mime: string) {
  return outFileName(name, '-min', mime)
}

// Явный тип результата: по умолчанию библиотека кодирует в тип исходника, а
// HEIC (Safari читает его нативно) и WebP там, где его не кодируют, canvas молча
// превращает в PNG — «сжатый» файл выходил больше оригинала.
function qualityType(f: File): string {
  if (f.type === 'image/png') return 'image/png'
  if (f.type === 'image/webp' && canEncode('image/webp')) return 'image/webp'
  return 'image/jpeg'
}

async function compressOne(f: File, stale: () => boolean): Promise<{ blob: Blob; fits: boolean } | null> {
  if (mode.value === 'size' && targetKB.value > 0) {
    // Десятичные КБ — влезает и туда, где лимит считают как 1000, и где как 1024
    const target = targetKB.value * 1000
    const d = await decodeImage(f)
    try {
      const r = await compressToSize(d.bitmap, target, {
        type: sizeOutputType(f.type, d.bitmap),
        maxSide: maxDim.value > 0 ? maxDim.value : undefined,
        isStale: stale,
      })
      return r && { blob: r.blob, fits: r.fits }
    } finally {
      d.bitmap.close()
    }
  }
  const imageCompression = (await import('browser-image-compression')).default
  const opts: Record<string, unknown> = { useWebWorker: true, initialQuality: quality.value, fileType: qualityType(f) }
  if (maxDim.value > 0) opts.maxWidthOrHeight = maxDim.value
  return { blob: await imageCompression(f, opts), fits: true }
}

async function process() {
  if (!files.value.length) return
  const stale = runs.start()
  busy.value = true
  error.value = ''
  clearResults()
  try {
    const used = new Set<string>()
    const out: { name: string; out: string; blob: Blob; orig: number; fits: boolean }[] = []
    for (const f of files.value) {
      const r = await compressOne(f, stale)
      if (!r || stale()) return
      // имя — по фактическому типу blob, а не по запрошенному
      out.push({ name: f.name, out: uniqueName(outName(f.name, r.blob.type), used), blob: r.blob, orig: f.size, fits: r.fits })
    }
    results.value = out.map((o) => ({
      name: o.name,
      out: o.out,
      url: URL.createObjectURL(o.blob),
      origSize: o.orig,
      newSize: o.blob.size,
      fits: o.fits,
    }))
    if (out.length > 1) {
      const JSZip = (await import('jszip')).default
      const zip = new JSZip()
      out.forEach((o) => zip.file(o.out, o.blob))
      const zb = await zip.generateAsync({ type: 'blob' })
      if (stale()) return
      zipUrl.value = URL.createObjectURL(zb)
    }
  } catch (err: unknown) {
    if (!stale()) error.value = errText(err, t, 'ui.img.compress.errFailed')
  } finally {
    if (!stale()) busy.value = false
  }
}

function onFiles(fs: File[]) {
  files.value = fs
  process()
}
</script>

<template>
  <section class="mx-auto max-w-3xl px-4 pt-12">
    <h1 class="text-3xl sm:text-4xl font-semibold tracking-tight">{{ $t('tools.compress-image.title') }}</h1>
    <p class="mt-3 text-[color:var(--muted)]">
      {{ $t('tools.compress-image.sub') }}
    </p>

      <DropZone
        :busy="busy" :has-file="!!files.length" multiple
        :cta="t('tools.compress-image.cta')" :busy-label="t('tools.compress-image.busy')"
        :change-label="t('ui.img.common.chooseAnother')" offline @files="onFiles"
      >
        <div class="mt-6 flex flex-col gap-3 items-center text-sm">
          <div class="flex gap-4">
            <label class="flex items-center gap-1">
              <input type="radio" value="quality" v-model="mode" @change="process" :disabled="busy" /> {{ t('ui.img.compress.quality') }}
            </label>
            <label class="flex items-center gap-1">
              <input type="radio" value="size" v-model="mode" @change="process" :disabled="busy" /> {{ t('presetCompress.target') }}
            </label>
          </div>
          <div class="flex flex-col sm:flex-row gap-4 items-center justify-center">
            <label v-if="mode === 'quality'" class="flex items-center gap-2">
              {{ t('ui.img.compress.quality') }}
              <input
                type="range" min="0.1" max="1" step="0.05"
                v-model.number="quality" @change="process" :disabled="busy || !files.length"
              />
              <span class="tabular-nums w-8">{{ Math.round(quality * 100) }}%</span>
            </label>
            <label v-else class="flex items-center gap-2">
              {{ t('ui.img.compress.target') }}
              <input
                type="number" min="10" step="10"
                v-model.number="targetKB" @change="process" :disabled="busy || !files.length"
                class="w-24 rounded border border-[color:var(--border)] px-2 py-1"
              /> KB
            </label>
            <label class="flex items-center gap-2">
              {{ t('ui.img.compress.maxSide') }}
              <input
                type="number" min="0" step="100" :placeholder="t('ui.img.compress.original')"
                v-model.number="maxDim" @change="process" :disabled="busy || !files.length"
                class="w-24 rounded border border-[color:var(--border)] px-2 py-1"
              />
            </label>
          </div>
        </div>

        <p v-if="error" class="mt-4 text-sm error" role="alert">{{ error }}</p>
        <p v-if="missed.length" class="mt-4 text-sm warn">
          {{ missed.length > 1 ? t('ui.img.compress.missedMany', { n: missed.length, limit: `${targetKB} KB` }) : t('ui.img.compress.missedOne', { limit: `${targetKB} KB` }) }}
        </p>
      </DropZone>

      <!-- Много файлов: zip + список -->
      <div
        v-if="results.length > 1"
        class="mt-8 rounded-2xl border border-[color:var(--border)] bg-[color:var(--surface)] p-5 text-center"
      >
        <i18n-t keypath="ui.img.compress.savedTotal" tag="p" scope="global" class="text-[color:var(--muted)] text-sm">
          <template #n>{{ results.length }}</template>
          <template #pct><span class="font-semibold text-[color:var(--ok)]">−{{ totalSaved }}%</span></template>
        </i18n-t>
        <a
          :href="zipUrl!" download="compressed.zip"
          class="inline-block mt-4 rounded-xl btn-accent px-6 py-3 font-semibold transition"
        >
          <Icon name="download" :size="18" :sw="2" class="inline-block align-middle mr-0.5" /> {{ t('common.downloadZip') }}
        </a>
        <ul class="mt-4 text-left text-sm divide-y divide-[color:var(--border)]">
          <li v-for="r in results" :key="r.out" class="flex justify-between gap-3 py-2">
            <span class="truncate">{{ r.out }}</span>
            <span class="text-[color:var(--muted)] whitespace-nowrap">
              {{ fmtSize(r.origSize) }} → <span class="text-[color:var(--ok)]">{{ fmtSize(r.newSize) }}</span>
            </span>
          </li>
        </ul>
      </div>

      <!-- Один файл: до/после + скачивание -->
      <div v-else-if="results.length === 1" class="mt-8 rounded-2xl border border-[color:var(--border)] bg-[color:var(--surface)] p-5">
        <div class="grid grid-cols-3 gap-4 text-center">
          <div>
            <p class="text-xs text-[color:var(--muted-2)]">{{ t('ui.img.compress.originalLabel') }}</p>
            <p class="font-semibold">{{ fmtSize(results[0].origSize) }}</p>
          </div>
          <div>
            <p class="text-xs text-[color:var(--muted-2)]">{{ t('ui.img.compress.compressed') }}</p>
            <p class="font-semibold text-[color:var(--ok)]">{{ fmtSize(results[0].newSize) }}</p>
          </div>
          <div>
            <p class="text-xs text-[color:var(--muted-2)]">{{ t('ui.img.compress.saved') }}</p>
            <p class="font-semibold" :class="totalSaved > 0 ? 'text-[color:var(--ok)]' : 'text-[color:var(--muted-2)]'">
              {{ totalSaved > 0 ? '−' + totalSaved + '%' : '—' }}
            </p>
          </div>
        </div>
        <div class="mt-5 text-center">
          <a
            :href="results[0].url" :download="results[0].out"
            class="inline-block rounded-xl btn-accent px-6 py-3 font-semibold transition"
          >
            <Icon name="download" :size="18" :sw="2" class="inline-block align-middle mr-0.5" /> {{ t('tools.compress-image.download') }}
          </a>
        </div>
        <img :src="results[0].url" class="mt-5 max-h-72 mx-auto object-contain rounded-lg" />
      </div>


    <section class="mt-14">
      <h2 class="text-xs font-semibold uppercase tracking-wider text-[color:var(--muted-2)]">{{ t('ui.img.compress.presetsHeading') }}</h2>
      <div class="mt-3 flex flex-wrap gap-2">
        <NuxtLink
          v-for="p in compressPresets" :key="p.slug" :to="localePath(`/compress-image-to-${p.slug}`)"
          class="rounded-full border border-[color:var(--border)] bg-[color:var(--surface)] px-4 py-1.5 text-sm text-[color:var(--muted)] hover:border-[color:var(--accent)] link-accent transition"
        >{{ compressLabel(p) }}</NuxtLink>
      </div>
    </section>

    <div class="mt-16 text-[color:var(--muted)]">
      <h2 class="text-xl font-bold text-[color:var(--text)]">{{ $t('tools.compress-image.howH2') }}</h2>
      <p class="mt-2">
        {{ $t('tools.compress-image.howP') }}
      </p>
      <h2 class="text-xl font-bold text-[color:var(--text)] mt-6">{{ $t('tools.compress-image.privH2') }}</h2>
      <p class="mt-2">
        {{ $t('tools.compress-image.privP') }}
      </p>
    </div>
  </section>
</template>
