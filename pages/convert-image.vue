<script setup lang="ts">
import { baseName, uniqueName, errText } from '~/utils/image'
import { canEncode, decodeImage, encodeCanvasStrict, releaseCanvas, scaledNote, unsupportedEncodeError } from '~/utils/image-canvas'
import { createRunGuard } from '~/utils/run-guard'
const { t } = useI18n()

type Fmt = 'image/png' | 'image/jpeg' | 'image/webp' | 'image/avif'
const EXT: Record<Fmt, string> = {
  'image/png': 'png',
  'image/jpeg': 'jpg',
  'image/webp': 'webp',
  'image/avif': 'avif',
}

const files = ref<File[]>([])
const target = ref<Fmt>('image/jpeg')
const results = ref<{ name: string; url: string }[]>([])
const zipUrl = ref<string | null>(null)
const busy = ref(false)
const error = ref('')
const note = ref('')
const runs = createRunGuard()
// Что браузер реально умеет кодировать — проверяем на клиенте после монтирования
// (AVIF через canvas почти нигде, WebP — не в Safari). До проверки считаем, что умеет.
const supported = ref<Record<Fmt, boolean>>({ 'image/png': true, 'image/jpeg': true, 'image/webp': true, 'image/avif': true })
onMounted(() => {
  supported.value = {
    'image/png': true,
    'image/jpeg': true,
    'image/webp': canEncode('image/webp'),
    'image/avif': canEncode('image/avif'),
  }
})

const ext = computed(() => EXT[target.value])

async function convertOne(file: File, type: Fmt): Promise<{ blob: Blob; scaled: string }> {
  const d = await decodeImage(file)
  const c = document.createElement('canvas')
  try {
    c.width = d.width
    c.height = d.height
    c.getContext('2d')!.drawImage(d.bitmap, 0, 0)
    // JPG не поддерживает прозрачность — encodeCanvas подложит белый.
    // Strict: toBlob на неподдерживаемом типе молча отдаёт PNG, а файл .avif с PNG внутри — обман.
    return { blob: await encodeCanvasStrict(c, type, 0.92), scaled: scaledNote(d, t) }
  } finally {
    d.bitmap.close()
    releaseCanvas(c)
  }
}

function clearResults() {
  results.value.forEach((r) => URL.revokeObjectURL(r.url))
  results.value = []
  if (zipUrl.value) URL.revokeObjectURL(zipUrl.value)
  zipUrl.value = null
}

async function process() {
  if (!files.value.length) return
  const stale = runs.start()
  const type = target.value
  busy.value = true
  error.value = ''
  note.value = ''
  clearResults()
  try {
    if (!supported.value[type]) throw unsupportedEncodeError(type)
    const used = new Set<string>()
    const out: { name: string; blob: Blob }[] = []
    let scaled = 0
    for (const f of files.value) {
      const r = await convertOne(f, type)
      if (stale()) return
      if (r.scaled) {
        scaled++
        note.value = files.value.length > 1 ? t('ui.img.convert.downscaledN', { n: scaled }) : r.scaled
      }
      out.push({ name: uniqueName(`${baseName(f.name)}.${EXT[type]}`, used), blob: r.blob })
    }
    results.value = out.map((o) => ({ name: o.name, url: URL.createObjectURL(o.blob) }))
    if (out.length > 1) {
      const JSZip = (await import('jszip')).default
      const zip = new JSZip()
      out.forEach((o) => zip.file(o.name, o.blob))
      const zb = await zip.generateAsync({ type: 'blob' })
      if (stale()) return
      zipUrl.value = URL.createObjectURL(zb)
    }
  } catch (err: unknown) {
    if (!stale()) error.value = errText(err, t, 'ui.img.convert.errConvert')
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
    <h1 class="text-3xl sm:text-4xl font-semibold tracking-tight">{{ $t('tools.convert-image.title') }}</h1>
    <p class="mt-3 text-[color:var(--muted)]">
      {{ $t('tools.convert-image.sub') }}
    </p>

      <DropZone
        :busy="busy" :has-file="!!files.length" multiple
        :cta="t('tools.convert-image.cta')" :busy-label="t('tools.convert-image.busy')"
        :change-label="t('ui.img.common.chooseAnother')" @files="onFiles"
      >
        <div class="mt-6 text-sm">
          <label class="inline-flex items-center gap-2">
            {{ t('ui.img.common.convertTo') }}
            <select
              v-model="target" @change="process" :disabled="busy || !files.length"
              class="rounded border border-[color:var(--border)] px-2 py-1"
            >
              <option value="image/jpeg">JPG</option>
              <option value="image/png">PNG</option>
              <option value="image/webp" :disabled="!supported['image/webp']">{{ supported['image/webp'] ? 'WebP' : t('ui.img.convert.notSupported', { fmt: 'WebP' }) }}</option>
              <option value="image/avif" :disabled="!supported['image/avif']">{{ supported['image/avif'] ? 'AVIF' : t('ui.img.convert.notSupported', { fmt: 'AVIF' }) }}</option>
            </select>
          </label>
        </div>
        <p v-if="results.length && target !== 'image/jpeg'" class="mt-3 text-xs text-[color:var(--muted-2)] max-w-md">
          {{ t('ui.img.convert.transparencyLong', { fmt: ext.toUpperCase() }) }}
        </p>
        <p v-if="note" class="mt-3 text-xs warn max-w-md">{{ note }}</p>
        <p v-if="error" class="mt-4 text-sm error" role="alert">{{ error }}</p>
      </DropZone>

      <div
        v-if="results.length > 1"
        class="mt-8 rounded-2xl border border-[color:var(--border)] bg-[color:var(--surface)] p-5 text-center"
      >
        <i18n-t keypath="ui.img.convert.imagesTo" tag="p" scope="global" class="text-[color:var(--muted)] text-sm">
          <template #n>{{ results.length }}</template>
          <template #fmt><span class="font-semibold uppercase text-[color:var(--ok)]">{{ ext }}</span></template>
        </i18n-t>
        <a
          :href="zipUrl!" :download="`converted-${ext}.zip`"
          class="inline-block mt-4 rounded-xl btn-accent px-6 py-3 font-semibold transition"
        >
          <Icon name="download" :size="18" :sw="2" class="inline-block align-middle mr-0.5" /> {{ t('common.downloadZip') }}
        </a>
        <ul class="mt-4 text-left text-sm divide-y divide-[color:var(--border)]">
          <li v-for="r in results" :key="r.name" class="truncate py-2">{{ r.name }}</li>
        </ul>
      </div>

      <div v-else-if="results.length === 1" class="mt-8 text-center rounded-2xl border border-[color:var(--border)] bg-[color:var(--surface)] p-5">
        <i18n-t keypath="ui.img.common.convertedTo" tag="p" scope="global" class="text-[color:var(--muted)] text-sm">
          <template #fmt><span class="font-semibold uppercase text-[color:var(--ok)]">{{ ext }}</span></template>
        </i18n-t>
        <img :src="results[0].url" class="mt-4 max-h-72 mx-auto object-contain rounded-lg" />
        <a
          :href="results[0].url" :download="results[0].name"
          class="inline-block mt-5 rounded-xl btn-accent px-6 py-3 font-semibold transition"
        >
          <Icon name="download" :size="18" :sw="2" class="inline-block align-middle mr-0.5" /> {{ t('tools.convert-image.download', { ext }) }}
        </a>
      </div>



    <div class="mt-16 text-[color:var(--muted)]">
      <h2 class="text-xl font-bold text-[color:var(--text)]">{{ $t('tools.convert-image.howH2') }}</h2>
      <p class="mt-2">
        {{ $t('tools.convert-image.howP') }}
      </p>
      <h2 class="text-xl font-bold text-[color:var(--text)] mt-6">{{ $t('tools.convert-image.privH2') }}</h2>
      <p class="mt-2">{{ $t('tools.convert-image.privP') }}</p>
    </div>

  </section>
</template>
