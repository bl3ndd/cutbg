<script setup lang="ts">
import {
  QR_TYPES, buildPayload, colorCheck, drawQr, emptyFields, qrMatrix, qrSvg, QrTooLongError,
  type Ecc, type QrType,
} from '~/utils/qr'

// Генератор QR — перенесён из QRafty (qrafty.cutbg.org) одной страницей: типы — вкладки внутри,
// отдельных URL под каждый тип нет. Код статичный, всё считается в браузере.
const { t } = useI18n()

const type = ref<QrType>('url')
const fields = reactive(emptyFields())
const fg = ref('#000000')
const bg = ref('#ffffff')
const margin = ref(4)
const eccChoice = ref<Ecc>('M')
const logo = ref<string | null>(null) // квадрат 256×256, PNG data: URL
const logoError = ref(false)

// С лого центр кода закрыт — нужен максимальный запас коррекции (H, 30%).
// Без лого по умолчанию M: H без нужды уплотняет сетку, и код хуже читается издалека.
const ecc = computed<Ecc>(() => (logo.value ? 'H' : eccChoice.value))
const PNG_SIZE = 1024

const payload = computed(() => buildPayload(type.value, fields))
const result = computed(() => {
  if (!payload.value) return { matrix: null, tooLong: false }
  try {
    return { matrix: qrMatrix(payload.value, ecc.value), tooLong: false }
  } catch (e) {
    if (e instanceof QrTooLongError) return { matrix: null, tooLong: true }
    throw e
  }
})
const style = computed(() => ({ fg: fg.value, bg: bg.value, margin: margin.value, logo: logo.value }))
const svg = computed(() => (result.value.matrix ? qrSvg(result.value.matrix, style.value) : ''))
const svgUrl = computed(() => (svg.value ? `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg.value)}` : ''))
const colors = computed(() => colorCheck(fg.value, bg.value))

// PNG — через канвас, с небольшой задержкой: при наборе текста не перерисовываем 1024×1024 на каждую букву.
const pngUrl = ref('')
let pngTimer: ReturnType<typeof setTimeout> | null = null
let pngReq = 0
let logoImg: HTMLImageElement | null = null
function renderPng() {
  const req = ++pngReq
  const m = result.value.matrix
  if (!m) return setPng('')
  const c = document.createElement('canvas')
  c.width = c.height = PNG_SIZE
  const ctx = c.getContext('2d')
  if (!ctx) return
  drawQr(ctx, m, style.value, PNG_SIZE, logo.value && logoImg ? logoImg : undefined)
  c.toBlob((b) => {
    if (req !== pngReq || !b) return
    setPng(URL.createObjectURL(b))
  }, 'image/png')
}
function setPng(url: string) {
  if (pngUrl.value) URL.revokeObjectURL(pngUrl.value)
  pngUrl.value = url
}
watch([result, style], () => {
  if (pngTimer) clearTimeout(pngTimer)
  pngTimer = setTimeout(renderPng, 150)
})
onBeforeUnmount(() => {
  if (pngTimer) clearTimeout(pngTimer)
  setPng('')
})

// Лого: обрезаем по центру в квадрат и ужимаем до 256 px — SVG с встроенным лого
// не раздувается до размера исходного фото, а в коде лого всё равно занимает 20%.
async function onLogo(e: Event) {
  const input = e.target as HTMLInputElement
  const file = input.files?.[0]
  input.value = ''
  if (!file) return
  logoError.value = false
  try {
    const bmp = await createImageBitmap(file)
    const side = Math.min(bmp.width, bmp.height)
    const c = document.createElement('canvas')
    c.width = c.height = 256
    c.getContext('2d')!.drawImage(bmp, (bmp.width - side) / 2, (bmp.height - side) / 2, side, side, 0, 0, 256, 256)
    bmp.close()
    const url = c.toDataURL('image/png')
    const img = new Image()
    img.src = url
    await img.decode()
    logoImg = img
    logo.value = url
  } catch {
    logoError.value = true
  }
}
function removeLogo() {
  logo.value = null
  logoImg = null
}

// /qr-code-generator?type=wifi — сразу нужная вкладка (так сюда ведут старые страницы QRafty).
// Вкладка из ?type=: следим за route.query, а не читаем один раз в onMounted — на пререндеренной
// странице роутер при гидрации сначала встаёт на путь из payload (без query) и только потом
// догоняет настоящий адрес. До монтирования вкладку не меняем — разойдётся с серверной разметкой.
const route = useRoute()
const hydrated = ref(false) // для e2e: вводить в поля до гидрации бесполезно — v-model их не видит
onMounted(() => {
  hydrated.value = true
  watch(
    () => route.query.type,
    (q) => {
      if (typeof q === 'string' && (QR_TYPES as readonly string[]).includes(q)) type.value = q as QrType
    },
    { immediate: true },
  )
})

const fileBase = computed(() => `qr-${type.value}`)
const input = 'w-full rounded-lg border border-[color:var(--border)] bg-transparent px-3 py-2'
</script>

<template>
  <section class="mx-auto max-w-3xl px-4 pt-12">
    <h1 class="text-3xl sm:text-4xl font-semibold tracking-tight">{{ t('tools.qr-code-generator.title') }}</h1>
    <p class="mt-3 text-[color:var(--muted)]">{{ t('tools.qr-code-generator.sub') }}</p>

    <div class="mt-8 rounded-2xl border border-[color:var(--border)] bg-[color:var(--surface)] p-4 sm:p-6 grid gap-6 sm:grid-cols-[minmax(0,1fr)_240px]" data-testid="qr-tool" :data-hydrated="hydrated || undefined">
      <!-- Тип + поля -->
      <div class="min-w-0">
        <div role="tablist" :aria-label="t('ui.qr.typeLabel')" class="flex flex-wrap gap-2">
          <button
            v-for="ty in QR_TYPES" :key="ty" type="button" role="tab" :aria-selected="type === ty"
            :data-testid="`qr-tab-${ty}`" :data-track-label="`type ${ty}`"
            class="rounded-lg border px-3 py-1.5 text-sm font-medium transition-colors"
            :class="type === ty
              ? 'border-[color:var(--accent)] bg-[color:var(--accent)] text-[color:var(--accent-on)]'
              : 'border-[color:var(--border)] text-[color:var(--muted)] hover:text-[color:var(--text)]'"
            @click="type = ty"
          >{{ t(`ui.qr.types.${ty}`) }}</button>
        </div>

        <div role="tabpanel" class="mt-5 grid gap-3 text-sm">
          <template v-if="type === 'url'">
            <label class="grid gap-1">{{ t('ui.qr.url') }}
              <input v-model="fields.url" type="url" inputmode="url" autocomplete="url" placeholder="https://example.com" :class="input" data-testid="qr-url" />
            </label>
          </template>

          <template v-else-if="type === 'text'">
            <label class="grid gap-1">{{ t('ui.qr.text') }}
              <textarea v-model="fields.text" rows="4" :placeholder="t('ui.qr.textPh')" :class="input" data-testid="qr-text" />
            </label>
          </template>

          <template v-else-if="type === 'wifi'">
            <label class="grid gap-1">{{ t('ui.qr.ssid') }}
              <input v-model="fields.wifi.ssid" type="text" autocomplete="off" :class="input" data-testid="qr-ssid" />
            </label>
            <label class="grid gap-1">{{ t('ui.qr.security') }}
              <select v-model="fields.wifi.security" :class="input" data-testid="qr-security">
                <option value="WPA">WPA / WPA2 / WPA3</option>
                <option value="WEP">WEP</option>
                <option value="nopass">{{ t('ui.qr.secNone') }}</option>
              </select>
            </label>
            <label v-if="fields.wifi.security !== 'nopass'" class="grid gap-1">{{ t('ui.qr.password') }}
              <input v-model="fields.wifi.password" type="text" autocomplete="off" spellcheck="false" :class="input" data-testid="qr-password" />
            </label>
            <label class="flex items-center gap-2">
              <input v-model="fields.wifi.hidden" type="checkbox" /> {{ t('ui.qr.hidden') }}
            </label>
          </template>

          <template v-else-if="type === 'vcard'">
            <div class="grid gap-3 sm:grid-cols-2">
              <label class="grid gap-1">{{ t('ui.qr.firstName') }}
                <input v-model="fields.vcard.firstName" type="text" autocomplete="given-name" :class="input" data-testid="qr-first-name" />
              </label>
              <label class="grid gap-1">{{ t('ui.qr.lastName') }}
                <input v-model="fields.vcard.lastName" type="text" autocomplete="family-name" :class="input" />
              </label>
              <label class="grid gap-1">{{ t('ui.qr.phone') }}
                <input v-model="fields.vcard.phone" type="tel" autocomplete="tel" :class="input" data-testid="qr-vcard-phone" />
              </label>
              <label class="grid gap-1">{{ t('ui.qr.email') }}
                <input v-model="fields.vcard.email" type="email" autocomplete="email" :class="input" />
              </label>
              <label class="grid gap-1">{{ t('ui.qr.company') }}
                <input v-model="fields.vcard.company" type="text" autocomplete="organization" :class="input" />
              </label>
              <label class="grid gap-1">{{ t('ui.qr.jobTitle') }}
                <input v-model="fields.vcard.title" type="text" autocomplete="organization-title" :class="input" />
              </label>
            </div>
            <label class="grid gap-1">{{ t('ui.qr.website') }}
              <input v-model="fields.vcard.website" type="url" inputmode="url" autocomplete="url" :class="input" />
            </label>
            <label class="grid gap-1">{{ t('ui.qr.address') }}
              <input v-model="fields.vcard.address" type="text" autocomplete="street-address" :class="input" />
            </label>
          </template>

          <template v-else-if="type === 'email'">
            <label class="grid gap-1">{{ t('ui.qr.to') }}
              <input v-model="fields.email.to" type="email" autocomplete="email" :class="input" data-testid="qr-email-to" />
            </label>
            <label class="grid gap-1">{{ t('ui.qr.subject') }}
              <input v-model="fields.email.subject" type="text" :class="input" />
            </label>
            <label class="grid gap-1">{{ t('ui.qr.body') }}
              <textarea v-model="fields.email.body" rows="3" :class="input" />
            </label>
          </template>

          <template v-else>
            <label class="grid gap-1">{{ t('ui.qr.phone') }}
              <input v-model="fields.sms.phone" type="tel" autocomplete="tel" :class="input" data-testid="qr-sms-phone" />
            </label>
            <label class="grid gap-1">{{ t('ui.qr.message') }}
              <textarea v-model="fields.sms.message" rows="3" :class="input" />
            </label>
          </template>
        </div>
      </div>

      <!-- Превью и скачивание: на телефоне — сразу под полями, на десктопе — справа -->
      <div class="sm:row-span-2 sm:col-start-2 sm:row-start-1">
        <div class="sm:sticky sm:top-20">
          <div
            class="mx-auto aspect-square w-full max-w-[240px] rounded-xl border border-[color:var(--border)] overflow-hidden"
            :class="svg ? '' : 'bg-[color:var(--surface-2)] grid place-items-center p-6 text-center text-xs text-[color:var(--muted-2)]'"
            data-testid="qr-preview"
          >
            <div v-if="svg" class="w-full h-full [&>svg]:w-full [&>svg]:h-full" role="img" :aria-label="t('ui.qr.previewAlt')" v-html="svg" />
            <span v-else>{{ t('ui.qr.empty') }}</span>
          </div>
          <p v-if="result.tooLong" class="mt-3 text-sm error text-center" role="alert" data-track-message="qr: too long">{{ t('ui.qr.tooLong') }}</p>
          <p v-else-if="svg && colors !== 'ok'" class="mt-3 text-xs warn text-center" data-testid="qr-color-warn">
            {{ colors === 'inverted' ? t('ui.qr.warnInverted') : t('ui.qr.warnLow') }}
          </p>
          <div v-if="svg" class="mt-4 grid gap-2">
            <a
              v-if="pngUrl" :href="pngUrl" :download="`${fileBase}.png`"
              class="rounded-xl btn-accent px-4 py-2.5 text-center font-semibold transition" data-testid="qr-download-png"
            >
              <Icon name="download" :size="18" :sw="2" class="inline-block align-middle mr-0.5" /> PNG · {{ PNG_SIZE }} px
            </a>
            <a
              :href="svgUrl" :download="`${fileBase}.svg`"
              class="rounded-xl border border-[color:var(--border)] px-4 py-2.5 text-center font-semibold transition-colors hover:border-[color:var(--accent)]" data-testid="qr-download-svg"
            >
              <Icon name="download" :size="18" :sw="2" class="inline-block align-middle mr-0.5" /> SVG
            </a>
            <p class="text-xs text-[color:var(--muted-2)] text-center">{{ t('ui.qr.static') }}</p>
          </div>
        </div>
      </div>

      <!-- Оформление -->
      <div class="grid gap-4 text-sm border-t border-[color:var(--border)] pt-5 sm:col-start-1">
        <p class="eyebrow">{{ t('ui.qr.style') }}</p>
        <div class="flex flex-wrap gap-x-6 gap-y-3 items-center">
          <label class="flex items-center gap-2">
            <input v-model="fg" type="color" class="w-8 h-8 rounded border border-[color:var(--border)] cursor-pointer" data-testid="qr-fg" />
            {{ t('ui.qr.fg') }}
          </label>
          <label class="flex items-center gap-2">
            <input v-model="bg" type="color" class="w-8 h-8 rounded border border-[color:var(--border)] cursor-pointer" data-testid="qr-bg" />
            {{ t('ui.qr.bg') }}
          </label>
        </div>
        <label class="flex items-center gap-2">
          {{ t('ui.qr.margin') }}
          <input v-model.number="margin" type="range" min="0" max="8" step="1" data-testid="qr-margin" />
          <span class="tabular-nums w-4">{{ margin }}</span>
        </label>
        <label class="flex flex-wrap items-center gap-2">
          {{ t('ui.qr.ecc') }}
          <select v-model="eccChoice" :disabled="!!logo" class="rounded border border-[color:var(--border)] bg-transparent px-2 py-1 disabled:opacity-40" data-testid="qr-ecc">
            <option value="L">L · 7%</option>
            <option value="M">M · 15%</option>
            <option value="Q">Q · 25%</option>
            <option value="H">H · 30%</option>
          </select>
          <span v-if="logo" class="text-xs text-[color:var(--muted-2)]">{{ t('ui.qr.eccLogo') }}</span>
        </label>
        <div class="flex flex-wrap items-center gap-3">
          <span>{{ t('ui.qr.logo') }}</span>
          <label class="cursor-pointer rounded-lg border border-[color:var(--border)] px-3 py-1.5 font-medium hover:border-[color:var(--accent)] transition-colors">
            {{ logo ? t('ui.qr.logoChange') : t('ui.qr.logoAdd') }}
            <input type="file" accept="image/*" class="sr-only" data-testid="qr-logo" @change="onLogo" />
          </label>
          <button v-if="logo" type="button" class="text-[color:var(--muted)] link-accent" data-testid="qr-logo-remove" @click="removeLogo">{{ t('ui.qr.logoRemove') }}</button>
          <span v-if="logoError" class="text-xs error">{{ t('ui.qr.logoError') }}</span>
        </div>
      </div>
    </div>

    <div class="mt-16 text-[color:var(--muted)]">
      <h2 class="text-xl font-bold text-[color:var(--text)]">{{ t('tools.qr-code-generator.howH2') }}</h2>
      <p class="mt-2">{{ t('tools.qr-code-generator.howP') }}</p>
      <h2 class="text-xl font-bold text-[color:var(--text)] mt-6">{{ t('tools.qr-code-generator.privH2') }}</h2>
      <p class="mt-2">{{ t('tools.qr-code-generator.privP') }}</p>
    </div>
  </section>
</template>
