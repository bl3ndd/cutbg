// Поиск по тулам: чистые функции, без Vue — проверяются unit-тестом.
// Ищем по названию, описанию и ключевым словам на текущем языке + английские название и синонимы
// из реестра (человек на /ru может набрать «jpg» или «pdf»).

export interface SearchDoc {
  slug: string
  title: string // локализованное — его и показываем
  description: string
  // остальное, по чему ищем: англ. название, keyword реестра, синонимы на обоих языках
  extra: string[]
}

// Нижний регистр + без латинских диакритик (é → e, ç → c), ё → е. Знаки тайского/хинди не трогаем:
// они не в диапазоне U+0300–036F, а без них слово уже другое.
export function normalize(s: string): string {
  return s
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/ё/g, 'е')
    .replace(/[\s\-_/.,:;()«»"'’+]+/g, ' ')
    .trim()
}

// Письменности без пробелов между словами (тайский, японский, китайский, корейские слитные формы):
// там ищем подстроку. В остальных синонимы и описание — только с начала слова, иначе «фон»
// находил HEIC→JPG через «айфон».
const NO_SPACES = /[\u0e00-\u0e7f\u3040-\u30ff\u3400-\u9fff\uac00-\ud7af]/

// Очки за совпадение одного слова запроса.
function scoreToken(tok: string, title: string, extra: string, desc: string): number {
  const at = (hay: string) => hay.startsWith(tok) || hay.includes(' ' + tok)
  const sub = NO_SPACES.test(tok)
  if (title.startsWith(tok)) return 10
  if (title.includes(' ' + tok)) return 8
  if (title.includes(tok)) return 6
  if (at(extra)) return 5
  if (sub && extra.includes(tok)) return 3
  if (at(desc)) return 2
  if (sub && desc.includes(tok)) return 1
  return 0
}

// Все слова запроса должны найтись; порядок — по сумме очков, при равенстве — порядок реестра.
export function searchTools(query: string, docs: SearchDoc[], limit = 8): SearchDoc[] {
  const tokens = normalize(query).split(' ').filter(Boolean)
  if (!tokens.length) return []
  const scored: { doc: SearchDoc; score: number; i: number }[] = []
  docs.forEach((doc, i) => {
    const title = normalize(doc.title)
    const extra = doc.extra.map(normalize).join(' ')
    const desc = normalize(doc.description)
    let score = 0
    for (const tok of tokens) {
      const s = scoreToken(tok, title, extra, desc)
      if (!s) return
      score += s
    }
    scored.push({ doc, score, i })
  })
  return scored
    .sort((a, b) => b.score - a.score || a.i - b.i)
    .slice(0, limit)
    .map((s) => s.doc)
}

// Ключевые слова из перевода — одной строкой через запятую (в vue-i18n нельзя `|`).
export const splitKeywords = (s: string) =>
  s
    .split(',')
    .map((w) => w.trim())
    .filter(Boolean)
