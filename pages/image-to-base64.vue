<script setup lang="ts">
import { createRunGuard } from '~/utils/run-guard'
import { errText, I18nError } from '~/utils/image'

const { t } = useI18n()
const runs = createRunGuard()

const b64 = ref('')
const busy = ref(false)
const copied = ref(false)
const error = ref('')

async function onFile(file: File) {
  const stale = runs.start()
  busy.value = true
  error.value = ''
  b64.value = ''
  try {
    const out = await new Promise<string>((res, rej) => {
      const r = new FileReader()
      r.onload = () => res(String(r.result))
      r.onerror = () => rej(new I18nError('Could not read this file.', 'ui.img.base64.errRead'))
      r.readAsDataURL(file)
    })
    if (!stale()) b64.value = out
  } catch (e: unknown) {
    if (!stale()) error.value = errText(e, t, 'ui.img.base64.errRead')
  } finally {
    if (!stale()) busy.value = false
  }
}

async function copy() {
  try {
    await navigator.clipboard.writeText(b64.value)
    copied.value = true
    setTimeout(() => (copied.value = false), 1200)
  } catch {
    /* clipboard недоступен */
  }
}

const size = computed(() => (b64.value ? `${Math.round((b64.value.length / 1024) * 10) / 10} KB` : ''))
</script>

<template>
  <section class="mx-auto max-w-3xl px-4 pt-12">
    <h1 class="text-3xl sm:text-4xl font-semibold tracking-tight">{{ t('tools.image-to-base64.title') }}</h1>
    <p class="mt-3 text-[color:var(--muted)]">{{ t('tools.image-to-base64.sub') }}</p>

      <DropZone :busy="busy" :has-file="!!b64" :cta="t('ui.img.common.chooseImage')" :change-label="t('common.changeImage')" :busy-label="t('ui.img.base64.encoding')" @file="onFile">
        <p v-if="error" class="mt-4 text-sm error" role="alert">{{ error }}</p>
      </DropZone>

      <div v-if="b64" class="mt-8 rounded-2xl border border-[color:var(--border)] bg-[color:var(--surface)] p-5">
        <div class="flex items-center justify-between mb-2">
          <span class="text-xs text-[color:var(--muted-2)]">Base64 · {{ size }}</span>
          <button
            @click="copy"
            class="text-xs rounded-md btn-accent px-3 py-1.5 font-semibold transition"
          >{{ copied ? t('ui.img.common.copied') : t('ui.img.common.copy') }}</button>
        </div>
        <textarea
          readonly :value="b64"
          class="w-full h-40 rounded-lg border border-[color:var(--border)] bg-[color:var(--surface-2)] p-3 font-mono text-xs text-[color:var(--muted)] resize-y"
        />
      </div>


    <div class="mt-16 text-[color:var(--muted)]">
      <h2 class="text-xl font-bold text-[color:var(--text)]">{{ t('tools.image-to-base64.howH2') }}</h2>
      <p class="mt-2">{{ t('tools.image-to-base64.howP') }}</p>
      <h2 class="text-xl font-bold text-[color:var(--text)] mt-6">{{ t('tools.image-to-base64.privH2') }}</h2>
      <p class="mt-2">{{ t('tools.image-to-base64.privP') }}</p>
    </div>
  </section>
</template>
