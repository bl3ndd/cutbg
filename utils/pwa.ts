// Кнопка «Установить приложение»: когда её показывать. Чистые функции — для тестов.

export const INSTALL_DISMISSED_KEY = 'pwa-install-dismissed'

// iOS Safari: beforeinstallprompt там нет, ставится только руками через
// «Поделиться → На экран Домой». iPadOS 13+ притворяется маком — ловим по тачу.
// Встроенные браузеры (Instagram, FB, Line, Google app) и Chrome/Firefox на iOS
// инструкцию про Safari не поймут — им не показываем.
export function isIosSafari(ua: string, maxTouchPoints = 0): boolean {
  const ios = /iP(hone|ad|od)/.test(ua) || (/Macintosh/.test(ua) && maxTouchPoints > 1)
  if (!ios || !/Safari\//.test(ua)) return false
  return !/CriOS|FxiOS|EdgiOS|OPiOS|YaBrowser|GSA\/|Instagram|FBAN|FBAV|Line\/|Twitter|MicroMessenger/.test(ua)
}

export type InstallMode = 'prompt' | 'ios' | null

// prompt — есть отложенный beforeinstallprompt (Chrome/Edge/Android).
// Уже установлено (standalone) или человек отказался — ничего не показываем.
export function installMode(o: {
  standalone: boolean
  dismissed: boolean
  hasPrompt: boolean
  iosSafari: boolean
}): InstallMode {
  if (o.standalone || o.dismissed) return null
  if (o.hasPrompt) return 'prompt'
  if (o.iosSafari) return 'ios'
  return null
}
