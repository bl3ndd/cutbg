// Явная отправка события в аналитику (Umami). No-op на сервере / до инициализации.
export function useTrack() {
  const { $track } = useNuxtApp()
  return (
    ($track as ((event: string, params?: Record<string, unknown>) => void) | undefined) ??
    (() => {})
  )
}
