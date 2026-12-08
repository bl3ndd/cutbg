// beforeinstallprompt приходит один раз и рано — часто до гидрации шапки.
// Ловим его здесь, на старте, и держим до клика по кнопке «Установить»
// (components/InstallButton.vue). preventDefault — чтобы Chrome не показывал
// свою мини-панель поверх контента: у нас своя ненавязчивая кнопка.
type BIPEvent = Event & { prompt: () => Promise<void>; userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }> }

export default defineNuxtPlugin(() => {
  const deferred = shallowRef<BIPEvent | null>(null)
  const installed = ref(false)
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault()
    deferred.value = e as BIPEvent
  })
  window.addEventListener('appinstalled', () => {
    installed.value = true
    deferred.value = null
  })
  return { provide: { installPrompt: { deferred, installed } } }
})
