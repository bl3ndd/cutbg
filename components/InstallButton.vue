<script setup lang="ts">
import { INSTALL_DISMISSED_KEY, installMode, isIosSafari } from '~/utils/pwa'

// «Установить приложение» в шапке. На десктопе — кнопка с подписью, на телефоне —
// одна иконка (шапка и так тесная). Не показываем, если уже установлено, если
// браузер установку не предлагает или человек от неё отказался.
const { t } = useI18n()
const track = useTrack()
const { $installPrompt } = useNuxtApp()
const ip = $installPrompt as
  | { deferred: Ref<(Event & { prompt: () => Promise<void>; userChoice: Promise<{ outcome: string }> }) | null>; installed: Ref<boolean> }
  | undefined

const standalone = ref(true) // до монтирования считаем «установлено» — без мигания кнопки
const dismissed = ref(false)
const ios = ref(false)
const open = ref(false)

onMounted(() => {
  standalone.value =
    window.matchMedia?.('(display-mode: standalone)').matches || (navigator as { standalone?: boolean }).standalone === true
  try {
    dismissed.value = !!localStorage.getItem(INSTALL_DISMISSED_KEY)
  } catch {
    /* приватный режим — просто не помним отказ */
  }
  ios.value = isIosSafari(navigator.userAgent, navigator.maxTouchPoints)
})

const mode = computed(() =>
  installMode({
    standalone: standalone.value || !!ip?.installed.value,
    dismissed: dismissed.value,
    hasPrompt: !!ip?.deferred.value,
    iosSafari: ios.value,
  }),
)

function dismiss() {
  open.value = false
  dismissed.value = true
  try {
    localStorage.setItem(INSTALL_DISMISSED_KEY, '1')
  } catch {
    /* приватный режим */
  }
}

async function onClick() {
  if (mode.value === 'ios') {
    open.value = !open.value
    return
  }
  const e = ip?.deferred.value
  if (!e) return
  track('pwa_install_click')
  // Событие одноразовое: после prompt() повторно его не вызвать.
  ip!.deferred.value = null
  await e.prompt()
  const { outcome } = await e.userChoice
  track('pwa_install_result', { outcome })
  // Отказался в системном окне — больше не навязываемся.
  if (outcome !== 'accepted') dismiss()
}
</script>

<template>
  <div v-if="mode" class="relative">
    <button
      type="button"
      data-testid="install-app"
      :aria-label="t('pwa.install')"
      :aria-expanded="mode === 'ios' ? open : undefined"
      class="flex items-center gap-1.5 h-9 px-2 sm:px-3 rounded-lg text-sm font-medium text-[color:var(--accent)] hover:bg-[color:var(--surface-2)] transition-colors"
      @click="onClick"
    >
      <Icon name="download" :size="18" :sw="2" />
      <span class="hidden sm:inline">{{ t('pwa.install') }}</span>
    </button>
    <div
      v-if="open"
      role="dialog"
      :aria-label="t('pwa.iosTitle')"
      class="fixed inset-x-4 top-[4.5rem] sm:absolute sm:inset-x-auto sm:right-0 sm:top-11 sm:w-64 z-20 rounded-xl border border-[color:var(--border)] bg-[color:var(--surface)] p-4 text-sm shadow-[0_10px_40px_-10px_rgba(0,0,0,.35)]"
    >
      <p class="font-semibold flex items-center gap-2">
        <Icon name="share" :size="18" :sw="2" class="text-[color:var(--accent)]" /> {{ t('pwa.iosTitle') }}
      </p>
      <p class="mt-2 text-[color:var(--muted)] leading-snug">{{ t('pwa.iosSteps') }}</p>
      <button type="button" class="btn-accent mt-3 w-full rounded-lg px-4 py-2 font-semibold" @click="dismiss">
        {{ t('pwa.gotIt') }}
      </button>
    </div>
  </div>
</template>
