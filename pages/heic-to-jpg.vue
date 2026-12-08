<script setup lang="ts">
import { decodeHeic } from '~/utils/heic'
import { uniqueName, errText } from '~/utils/image'
import { createRunGuard } from '~/utils/run-guard'

const { t } = useI18n()

const files = ref<File[]>([])
const target = ref<'image/jpeg' | 'image/png'>('image/jpeg')
const results = ref<{ name: string; url: string }[]>([])
const zipUrl = ref<string | null>(null)
const busy = ref(false)
const error = ref('')
const runs = createRunGuard()

const ext = computed(() => (target.value === 'image/png' ? 'png' : 'jpg'))

function base(name: string) {
  return name.replace(/\.[^.]+$/, '') || 'photo'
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
  busy.value = true
  error.value = ''
  clearResults()
  try {
    // IMG_0001.HEIC из двух разных папок давали одно имя и затирали друг друга в zip
    const used = new Set<string>()
    const out: { name: string; blob: Blob }[] = []
    for (const f of files.value) {
      const blob = await decodeHeic(f, target.value)
      if (stale()) return
      out.push({ name: uniqueName(`${base(f.name)}.${ext.value}`, used), blob })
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
    if (!stale()) error.value = errText(err, t, 'ui.img.heic.errConvert')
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
    <h1 class="text-3xl sm:text-4xl font-semibold tracking-tight">{{ $t('tools.heic-to-jpg.title') }}</h1>
    <p class="mt-3 text-[color:var(--muted)]">
      {{ $t('tools.heic-to-jpg.sub') }}
    </p>

      <DropZone
        :busy="busy" :has-file="!!files.length" multiple :decode="false"
        :cta="t('tools.heic-to-jpg.cta')" :busy-label="t('tools.heic-to-jpg.busy')" :change-label="t('ui.img.common.chooseAnother')"
        accept=".heic,.heif,image/heic,image/heif" @files="onFiles"
      >
        <div class="mt-6 text-sm">
          <label class="inline-flex items-center gap-2">
            {{ t('ui.img.common.convertTo') }}
            <select v-model="target" @change="process" :disabled="busy || !files.length"
              class="rounded border border-[color:var(--border)] px-2 py-1">
              <option value="image/jpeg">JPG</option>
              <option value="image/png">PNG</option>
            </select>
          </label>
        </div>
        <p v-if="error" class="mt-4 text-sm error" role="alert">{{ error }}</p>
      </DropZone>

      <div
        v-if="results.length > 1"
        class="mt-8 rounded-2xl border border-[color:var(--border)] bg-[color:var(--surface)] p-5 text-center"
      >
        <i18n-t keypath="ui.img.heic.photosTo" tag="p" scope="global" class="text-[color:var(--muted)] text-sm">
          <template #n>{{ results.length }}</template>
          <template #fmt><span class="font-semibold uppercase text-[color:var(--ok)]">{{ ext }}</span></template>
        </i18n-t>
        <a
          :href="zipUrl!" :download="`heic-to-${ext}.zip`"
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
          <Icon name="download" :size="18" :sw="2" class="inline-block align-middle mr-0.5" /> {{ t('tools.heic-to-jpg.download', { ext }) }}
        </a>
      </div>



    <div class="mt-16 text-[color:var(--muted)]">
      <h2 class="text-xl font-bold text-[color:var(--text)]">{{ $t('tools.heic-to-jpg.howH2') }}</h2>
      <p class="mt-2">
        {{ $t('tools.heic-to-jpg.howP') }}
      </p>
      <h2 class="text-xl font-bold text-[color:var(--text)] mt-6">{{ $t('tools.heic-to-jpg.privH2') }}</h2>
      <p class="mt-2">{{ $t('tools.heic-to-jpg.privP') }}</p>
    </div>
  </section>
</template>
