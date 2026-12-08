<script setup lang="ts">
import { fmtSize, savedPercent, outFileName, uniqueName, errText } from '~/utils/image'
import { decodeImage } from '~/utils/image-canvas'
import { hasEmbeddedMetadata } from '~/utils/image-meta'
import { compressToSize, sizeOutputType } from '~/utils/image-compress'
import { createRunGuard } from '~/utils/run-guard'
import { compressPresets, compressTargetBytes, getCompressPreset } from '~/utils/presets'

const route = useRoute()
const { t, te } = useI18n()
const localePath = useLocalePath()

const targetSlug = computed(() => String(route.params.target || ''))
const preset = computed(() => getCompressPreset(targetSlug.value))
if (!preset.value) throw createError({ statusCode: 404, statusMessage: 'Unknown target size', fatal: true })

const { compressLabel, compressParams, compressMeta } = usePresetText()
// size — с локальной единицей («100 Ko» во fr, «100 КБ» в ru): так и ищут.
const P = computed(() => compressParams(preset.value!))
const meta = computed(() => compressMeta(preset.value!))

useHead(() => ({
  title: meta.value.title,
  meta: [
    { name: 'description', content: meta.value.desc },
    { property: 'og:title', content: meta.value.title },
    { property: 'og:description', content: meta.value.desc },
  ],
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: [1, 2, 3].map((i) => ({
          '@type': 'Question',
          name: t(`presetCompress.faq${i}q`, P.value),
          acceptedAnswer: { '@type': 'Answer', text: t(`presetCompress.faq${i}a`, P.value) },
        })),
      }),
    },
  ],
}))

const faqItems = computed(() => [1, 2, 3].map((i) => ({ q: t(`presetCompress.faq${i}q`, P.value), a: t(`presetCompress.faq${i}a`, P.value) })))
const related = computed(() => compressPresets.filter((p) => p.slug !== targetSlug.value))

const files = ref<File[]>([])
const results = ref<{ name: string; out: string; url: string; origSize: number; newSize: number; fits: boolean }[]>([])
const zipUrl = ref<string | null>(null)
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
  return outFileName(name, `-${preset.value!.slug}`, mime)
}

async function process() {
  if (!files.value.length) return
  const stale = runs.start()
  busy.value = true
  error.value = ''
  clearResults()
  try {
    // Десятичные КБ: формы загрузки часто считают «100 KB» как 100 000 байт — так влезаем при любом толковании
    const target = compressTargetBytes(preset.value!)
    const used = new Set<string>()
    const out: { name: string; out: string; blob: Blob; orig: number; fits: boolean }[] = []
    for (const f of files.value) {
      let blob: Blob
      let fits = true
      // Уже влезает — не пережимаем: лишняя генерация JPEG только портит картинку. Но только если
      // в файле нет EXIF/GPS/XMP: иначе отдали бы оригинал вместе с координатами (фидбек с Reddit, 11.11.2026).
      const fitsAlready = f.size <= target && /^image\/(jpeg|png|webp)$/.test(f.type)
      const passthrough = fitsAlready && !hasEmbeddedMetadata(new Uint8Array(await f.arrayBuffer()))
      // Влезал, но с метаданными: пережимаем только ради их удаления — цель тогда размер оригинала,
      // а не лимит, иначе q=0.92 раздувал JPEG, снятый на q=80, почти до самого лимита.
      const goal = fitsAlready ? f.size : target
      if (passthrough) {
        blob = f
      } else {
        const d = await decodeImage(f)
        try {
          const r = await compressToSize(d.bitmap, goal, { type: sizeOutputType(f.type, d.bitmap), isStale: stale })
          if (!r) return
          blob = r.blob
          fits = r.fits
        } finally {
          d.bitmap.close()
        }
      }
      if (stale()) return
      out.push({ name: f.name, out: uniqueName(outName(f.name, blob.type), used), blob, orig: f.size, fits })
    }
    results.value = out.map((o) => ({ name: o.name, out: o.out, url: URL.createObjectURL(o.blob), origSize: o.orig, newSize: o.blob.size, fits: o.fits }))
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
    <div class="flex justify-center">
      <ToolIcon slug="compress-image" :tile="64" :radius="12" :size="30" />
    </div>
    <h1 class="mt-4 text-3xl sm:text-4xl font-semibold tracking-tight text-center">{{ t('presetCompress.h1', P) }}</h1>
    <p class="mt-3 text-center text-[color:var(--muted)] max-w-xl mx-auto">{{ t('presetCompress.sub', P) }}</p>

      <DropZone
        :busy="busy" :has-file="!!files.length" multiple :cta="t('tools.compress-image.cta')" :busy-label="t('tools.compress-image.busy')"
        :change-label="t('ui.img.common.chooseAnother')" offline @files="onFiles"
      >
        <p class="mt-4 text-center text-sm text-[color:var(--muted-2)]">
          {{ t('presetCompress.target', P) }}: <span class="font-semibold text-[color:var(--muted)]">{{ P.size }}</span>
        </p>
        <p v-if="error" class="mt-4 text-sm error" role="alert">{{ error }}</p>
        <p v-if="missed.length" class="mt-4 text-sm warn">
          {{ missed.length > 1 ? t('ui.img.compress.missedMany', { n: missed.length, limit: P.size }) : t('ui.img.compress.missedOne', { limit: P.size }) }}
        </p>
      </DropZone>

      <div v-if="results.length > 1" class="mt-8 rounded-2xl border border-[color:var(--border)] bg-[color:var(--surface)] p-5 text-center">
        <i18n-t keypath="ui.img.compress.savedTotal" tag="p" scope="global" class="text-[color:var(--muted)] text-sm">
          <template #n>{{ results.length }}</template>
          <template #pct><span class="font-semibold text-[color:var(--ok)]">−{{ totalSaved }}%</span></template>
        </i18n-t>
        <a :href="zipUrl!" download="compressed.zip" class="inline-block mt-4 rounded-xl btn-accent px-6 py-3 font-semibold transition">
          <Icon name="download" :size="18" :sw="2" class="inline-block align-middle mr-0.5" /> {{ t('common.downloadZip') }}
        </a>
        <ul class="mt-4 text-left text-sm divide-y divide-[color:var(--border)]">
          <li v-for="r in results" :key="r.out" class="flex justify-between gap-3 py-2">
            <span class="truncate">{{ r.out }}</span>
            <span class="text-[color:var(--muted)] whitespace-nowrap">{{ fmtSize(r.origSize) }} → <span class="text-[color:var(--ok)]">{{ fmtSize(r.newSize) }}</span></span>
          </li>
        </ul>
        <p class="mt-3 text-xs text-[color:var(--muted-2)]" data-testid="meta-removed">{{ t('ui.img.common.metaRemoved') }}</p>
      </div>

      <div v-else-if="results.length === 1" class="mt-8 rounded-2xl border border-[color:var(--border)] bg-[color:var(--surface)] p-5">
        <p class="text-center text-[color:var(--muted)] text-sm">
          {{ t('presetCompress.result', P) }} <span class="font-semibold text-[color:var(--ok)]">{{ fmtSize(results[0].newSize) }}</span>
          <span class="ml-1 text-[color:var(--muted-2)]">{{ t('ui.img.compress.fromSize', { size: fmtSize(results[0].origSize), pct: totalSaved }) }}</span>
        </p>
        <div class="mt-5 text-center">
          <a :href="results[0].url" :download="results[0].out" class="inline-block rounded-xl btn-accent px-6 py-3 font-semibold transition">
            <Icon name="download" :size="18" :sw="2" class="inline-block align-middle mr-0.5" /> {{ t('tools.compress-image.download') }}
          </a>
          <p class="mt-2 text-xs text-[color:var(--muted-2)]" data-testid="meta-removed">{{ t('ui.img.common.metaRemoved') }}</p>
        </div>
        <img :src="results[0].url" class="mt-5 max-h-72 mx-auto object-contain rounded-lg" />
      </div>


    <div class="mt-16 text-[color:var(--muted)]">
      <p v-if="te('presetNotes.' + preset!.slug)" class="text-[15px] leading-relaxed">{{ t('presetNotes.' + preset!.slug) }}</p>
      <h2 class="text-xl font-bold text-[color:var(--text)] mt-6">{{ t('presetCompress.howH2', P) }}</h2>
      <p class="mt-2">{{ t('presetCompress.howP', P) }}</p>
      <h2 class="text-xl font-bold text-[color:var(--text)] mt-6">{{ t('presetCompress.privH2', P) }}</h2>
      <p class="mt-2">{{ t('presetCompress.privP', P) }}</p>
    </div>

    <FaqBlock :items="faqItems" />

    <section class="mt-16">
      <h2 class="text-xs font-semibold uppercase tracking-wider text-[color:var(--muted-2)]">{{ t('presetCompress.related') }}</h2>
      <div class="mt-3 flex flex-wrap gap-2">
        <NuxtLink
          v-for="p in related" :key="p.slug" :to="localePath(`/compress-image-to-${p.slug}`)"
          class="rounded-full border border-[color:var(--border)] bg-[color:var(--surface)] px-4 py-1.5 text-sm text-[color:var(--muted)] hover:border-[color:var(--accent)] link-accent transition"
        >{{ compressLabel(p) }}</NuxtLink>
      </div>
    </section>
  </section>
</template>
