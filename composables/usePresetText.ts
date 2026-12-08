import { presetText } from '~/utils/preset-text'

export function usePresetText() {
  const { t, te } = useI18n()
  return presetText(t, te)
}
