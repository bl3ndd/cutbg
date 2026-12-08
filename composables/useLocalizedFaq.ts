import { faqs } from '~/utils/faq'

// Локализованный FAQ по slug (fallback на английский из faq.ts).
// te() в vue-i18n 11 даёт true только для листовых строк — для массива faq.<slug>
// всегда false, и все локали молча получали английский FAQ. Поэтому смотрим tm():
// он возвращает сам массив (или ключ/пустоту, если перевода нет).
export function useLocalizedFaq(slug: MaybeRefOrGetter<string>) {
  const { tm, rt } = useI18n()
  return computed(() => {
    const s = toValue(slug)
    const arr = tm(`faq.${s}`) as unknown
    if (Array.isArray(arr) && arr.length) {
      const str = (v: unknown) => (typeof v === 'string' ? v : rt(v as Parameters<typeof rt>[0]))
      return (arr as Array<{ q: unknown; a: unknown }>).map((item) => ({ q: str(item.q), a: str(item.a) }))
    }
    return faqs[s]
  })
}
