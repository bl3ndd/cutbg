import { altNotice, getAlternative, type Alternative } from '~/utils/alternatives'

// Страница «alternative to X» на текущей локали. Английский — источник истины в
// utils/alternatives.ts; переводы лежат в ui.site.alts.<slug> (те же поля, rows — по
// индексу). Чего нет в переводе — остаётся английским, ничего не теряется.
// Как и в useLocalizedFaq, массивы/объекты достаём через tm(): te() видит только листья.
export function useLocalizedAlternative(slug: MaybeRefOrGetter<string>) {
  const { tm, rt, locale } = useI18n()
  return computed<Alternative | undefined>(() => {
    const base = getAlternative(toValue(slug))
    if (!base) return undefined
    void locale.value // пересчёт при смене языка
    const raw = tm(`ui.site.alts.${base.slug}`) as unknown
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return base
    const tr = raw as Record<string, unknown>
    const str = (v: unknown, fb: string): string => {
      if (typeof v === 'string') return v || fb
      if (v && (typeof v === 'function' || typeof v === 'object')) {
        const s = rt(v as Parameters<typeof rt>[0])
        return typeof s === 'string' && s ? s : fb
      }
      return fb
    }
    const arr = (v: unknown) => (Array.isArray(v) ? (v as unknown[]) : [])
    const rows = arr(tr.rows) as Array<Record<string, unknown>>
    const whyUs = arr(tr.whyUs)
    const faq = arr(tr.faq) as Array<Record<string, unknown>>
    return {
      ...base,
      toolLabel: str(tr.toolLabel, base.toolLabel),
      intro: str(tr.intro, base.intro),
      ...(base.introClosed ? { introClosed: str(tr.introClosed, base.introClosed) } : {}),
      ...(base.competitorClosed ? { competitorClosed: str(tr.competitorClosed, base.competitorClosed) } : {}),
      notice: str(tr.notice, base.notice ?? altNotice(base.competitor)),
      theyWin: str(tr.theyWin, base.theyWin),
      rows: base.rows.map((r, i) => ({
        ...r,
        label: str(rows[i]?.label, r.label),
        cutbg: str(rows[i]?.cutbg, r.cutbg),
        them: str(rows[i]?.them, r.them),
        ...(r.themClosed ? { themClosed: str(rows[i]?.themClosed, r.themClosed) } : {}),
      })),
      whyUs: base.whyUs.map((w, i) => str(whyUs[i], w)),
      faq: base.faq.map((f, i) => ({ q: str(faq[i]?.q, f.q), a: str(faq[i]?.a, f.a) })),
    }
  })
}
