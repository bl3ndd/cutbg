<script setup lang="ts">
import { fmtSize, outFileName, errText } from '~/utils/image'
import { decodeImage, encodeCanvas, outputTypeFor, releaseCanvas } from '~/utils/image-canvas'
import { compressToSize } from '~/utils/image-compress'
import { createRunGuard } from '~/utils/run-guard'
import { resizePresets, getResizePreset, presetDims } from '~/utils/presets'

const route = useRoute()
const { t, te } = useI18n()
const localePath = useLocalePath()

const presetSlug = computed(() => String(route.params.preset || ''))
const preset = computed(() => getResizePreset(presetSlug.value))
if (!preset.value) throw createError({ statusCode: 404, statusMessage: 'Unknown size', fatal: true })

const { resizeName, resizeParams, resizeMeta } = usePresetText()
const dims = computed(() => presetDims(preset.value!))
// name — локализованный для фото в см/мм («ảnh thẻ 3x4 cm»), иначе бренд-дескриптор.
const P = computed(() => resizeParams(preset.value!))
const meta = computed(() => resizeMeta(preset.value!))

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
          name: t(`presetResize.faq${i}q`, P.value),
          acceptedAnswer: { '@type': 'Answer', text: t(`presetResize.faq${i}a`, P.value) },
        })),
      }),
    },
  ],
}))

const faqItems = computed(() => [1, 2, 3].map((i) => ({ q: t(`presetResize.faq${i}q`, P.value), a: t(`presetResize.faq${i}a`, P.value) })))
const related = computed(() => resizePresets.filter((p) => p.slug !== presetSlug.value))

const originalFile = ref<File | null>(null)
const mode = ref<'fill' | 'fit'>('fill')
const result = ref<{ url: string; size: number; type: string } | null>(null)
const busy = ref(false)
const error = ref('')
const runs = createRunGuard()
let src: ImageBitmap | null = null

function clearResult() {
  if (result.value) URL.revokeObjectURL(result.value.url)
  result.value = null
}

async function run() {
  if (!originalFile.value || !src) return
  const stale = runs.start()
  busy.value = true
  error.value = ''
  const { w, h } = preset.value!
  const c = document.createElement('canvas')
  try {
    c.width = w
    c.height = h
    const ctx = c.getContext('2d')!
    ctx.imageSmoothingQuality = 'high'
    const scale = mode.value === 'fill' ? Math.max(w / src.width, h / src.height) : Math.min(w / src.width, h / src.height)
    const dw = src.width * scale
    const dh = src.height * scale
    ctx.drawImage(src, (w - dw) / 2, (h - dh) / 2, dw, dh)
    // Формат — по исходнику (не по холсту: поля в режиме fit прозрачные у любого файла).
    // Для JPEG encodeCanvas подложит белый — и под прозрачные пиксели, и под поля.
    let blob: Blob
    const maxKB = preset.value!.maxKB
    if (maxKB) {
      // Пресет под форму с лимитом (паспорт/виза США: JPEG ≤ 240 КБ) — всегда JPEG, качество
      // подбирается под лимит, размер в пикселях остаётся ровно w×h.
      const bmp = await createImageBitmap(c)
      try {
        const r = await compressToSize(bmp, maxKB * 1000, { type: 'image/jpeg', isStale: stale })
        if (!r) return
        blob = r.blob
      } finally {
        bmp.close()
      }
    } else {
      blob = await encodeCanvas(c, outputTypeFor(originalFile.value.type, src), 0.92)
    }
    if (stale()) return
    clearResult()
    result.value = { url: URL.createObjectURL(blob), size: blob.size, type: blob.type }
  } catch (err: unknown) {
    if (!stale()) error.value = errText(err, t, 'ui.img.resize.errResize')
  } finally {
    releaseCanvas(c)
    if (!stale()) busy.value = false
  }
}

async function onFile(file: File) {
  const stale = runs.start()
  error.value = ''
  clearResult()
  src?.close()
  src = null
  originalFile.value = null
  try {
    const d = await decodeImage(file)
    if (stale()) return d.bitmap.close()
    src = d.bitmap
    originalFile.value = file
  } catch (err: unknown) {
    if (!stale()) error.value = errText(err, t, 'ui.img.common.errRead')
    return
  }
  await run()
}

const downloadName = computed(() =>
  result.value ? outFileName(originalFile.value?.name || 'image', `-${preset.value!.slug}`, result.value.type) : '',
)
</script>

<template>
  <section class="mx-auto max-w-3xl px-4 pt-12">
    <div class="flex justify-center">
      <ToolIcon slug="resize-image" :tile="64" :radius="12" :size="30" />
    </div>
    <h1 class="mt-4 text-3xl sm:text-4xl font-semibold tracking-tight text-center">{{ t('presetResize.h1', P) }}</h1>
    <p class="mt-3 text-center text-[color:var(--muted)] max-w-xl mx-auto">{{ t('presetResize.sub', P) }}</p>

      <DropZone :busy="busy" :has-file="!!originalFile" :cta="t('tools.resize-image.cta')" :change-label="t('common.changeImage')" :busy-label="t('tools.resize-image.busy')" offline @file="onFile">
        <div v-if="originalFile" class="mt-6 flex flex-wrap gap-4 items-center justify-center text-sm">
          <span class="text-[color:var(--muted-2)]">{{ t('ui.img.resize.target', { dims }) }}</span>
          <label class="flex items-center gap-1">
            <input type="radio" value="fill" v-model="mode" @change="run" :disabled="busy" /> {{ t('presetResize.fill') }}
          </label>
          <label class="flex items-center gap-1">
            <input type="radio" value="fit" v-model="mode" @change="run" :disabled="busy" /> {{ t('presetResize.fit') }}
          </label>
        </div>
        <p v-if="error" class="mt-4 text-sm error" role="alert">{{ error }}</p>
      </DropZone>

      <div v-if="result" class="mt-8 text-center rounded-2xl border border-[color:var(--border)] bg-[color:var(--surface)] p-5">
        <p class="text-[color:var(--muted)] text-sm">{{ dims }} px · {{ fmtSize(result.size) }}</p>
        <p v-if="preset!.maxKB" class="mt-1 text-sm text-[color:var(--ok)]" data-testid="under-limit">{{ t('presetResize.underLimit', { size: `${preset!.maxKB} ${t('presetCompress.unitKB')}` }) }}</p>
        <p class="mt-1 text-xs text-[color:var(--muted-2)]" data-testid="meta-removed">{{ t('ui.img.common.metaRemoved') }}</p>
        <img :src="result.url" class="mt-4 max-h-72 mx-auto object-contain rounded-lg" />
        <a :href="result.url" :download="downloadName" class="inline-block mt-5 rounded-xl btn-accent px-6 py-3 font-semibold transition">
          <Icon name="download" :size="18" :sw="2" class="inline-block align-middle mr-0.5" /> {{ t('tools.resize-image.download') }}
        </a>
      </div>

    <div class="mt-16 text-[color:var(--muted)]">
      <p v-if="te('presetNotes.' + preset!.slug)" class="text-[15px] leading-relaxed">{{ t('presetNotes.' + preset!.slug) }}</p>
      <h2 class="text-xl font-bold text-[color:var(--text)] mt-6">{{ t('presetResize.howH2', P) }}</h2>
      <p class="mt-2">{{ t('presetResize.howP', P) }}</p>
      <h2 class="text-xl font-bold text-[color:var(--text)] mt-6">{{ t('presetResize.privH2', P) }}</h2>
      <p class="mt-2">{{ t('presetResize.privP', P) }}</p>
    </div>

    <FaqBlock :items="faqItems" />

    <section class="mt-16">
      <h2 class="text-xs font-semibold uppercase tracking-wider text-[color:var(--muted-2)]">{{ t('presetResize.related') }}</h2>
      <div class="mt-3 flex flex-wrap gap-2">
        <NuxtLink
          v-for="p in related" :key="p.slug" :to="localePath(`/resize-image-${p.slug}`)"
          class="rounded-full border border-[color:var(--border)] bg-[color:var(--surface)] px-4 py-1.5 text-sm text-[color:var(--muted)] hover:border-[color:var(--accent)] link-accent transition"
        >{{ resizeName(p) }} · {{ p.w }}×{{ p.h }}</NuxtLink>
      </div>
    </section>
  </section>
</template>
