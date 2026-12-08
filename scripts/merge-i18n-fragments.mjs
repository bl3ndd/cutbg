// Сливает фрагменты переводов i18n/fragments/<namespace>/<locale>.json в
// i18n/locales/<locale>.json.
//
// Глубокое слияние с сохранением текста файла: существующие ключи остаются на
// своих местах (лист из фрагмента заменяет только своё значение), новые ключи
// дописываются в конец своего объекта с отступом 2 пробела. Остальной файл не
// переформатируется (в локалях есть однострочные объекты внутри массивов FAQ —
// JSON.stringify их бы развернул). Идемпотентно: повторный запуск ничего не меняет.
//
//   node scripts/merge-i18n-fragments.mjs            # слить всё
//   node scripts/merge-i18n-fragments.mjs --check    # только проверить, что слито (exit 1, если нет)
import { readFileSync, writeFileSync, readdirSync, existsSync, statSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const fragDir = join(root, 'i18n', 'fragments')
const localeDir = join(root, 'i18n', 'locales')
const check = process.argv.includes('--check')

const isObj = (v) => v !== null && typeof v === 'object' && !Array.isArray(v)

// Мини-парсер JSON, запоминающий позиции: для объектов — индекс закрывающей
// скобки и конец последнего значения, для остальных значений — их отрезок.
function parse(text) {
  let i = 0
  const ws = () => {
    while (i < text.length && /\s/.test(text[i])) i++
  }
  const str = () => {
    const start = i
    i++ // "
    while (text[i] !== '"') i += text[i] === '\\' ? 2 : 1
    i++
    return { type: 'str', start, end: i, value: JSON.parse(text.slice(start, i)) }
  }
  const value = () => {
    ws()
    const c = text[i]
    if (c === '{') {
      const start = i
      i++
      const members = new Map()
      let lastEnd = -1
      ws()
      if (text[i] === '}') {
        const close = i++
        return { type: 'obj', start, close, end: i, members, lastEnd }
      }
      for (;;) {
        ws()
        const key = str().value
        ws()
        i++ // :
        const v = value()
        members.set(key, v)
        lastEnd = v.end
        ws()
        if (text[i] === ',') {
          i++
          continue
        }
        // }
        const close = i++
        return { type: 'obj', start, close, end: i, members, lastEnd }
      }
    }
    if (c === '[') {
      const start = i
      i++
      ws()
      if (text[i] === ']') return { type: 'arr', start, end: ++i }
      for (;;) {
        value()
        ws()
        if (text[i++] === ']') return { type: 'arr', start, end: i }
      }
    }
    if (c === '"') return str()
    const start = i
    while (i < text.length && /[^\s,}\]]/.test(text[i])) i++
    return { type: 'lit', start, end: i }
  }
  const node = value()
  return node
}

function lineIndent(text, pos) {
  const ls = text.lastIndexOf('\n', pos - 1) + 1
  let n = 0
  while (text[ls + n] === ' ') n++
  return n
}

function serialize(v, indent) {
  return JSON.stringify(v, null, 2).split('\n').join('\n' + ' '.repeat(indent))
}

// Собирает правки текста для слияния фрагмента src в узел obj.
function collect(text, obj, src, path, edits) {
  const closeIndent = lineIndent(text, obj.close)
  const ind = closeIndent + 2
  const added = []
  for (const [k, v] of Object.entries(src)) {
    const p = path ? `${path}.${k}` : k
    const cur = obj.members.get(k)
    if (!cur) {
      added.push(`${' '.repeat(ind)}${JSON.stringify(k)}: ${serialize(v, ind)}`)
    } else if (isObj(v)) {
      if (cur.type !== 'obj') throw new Error(`${p}: fragment has an object, locale has a value`)
      collect(text, cur, v, p, edits)
    } else {
      if (cur.type === 'obj') throw new Error(`${p}: fragment has a value, locale has an object`)
      // Сравниваем по значению, а не по тексту: массив в файле отформатирован с
      // отступами, и текстовое сравнение считало его изменённым на каждом прогоне.
      const same = JSON.stringify(JSON.parse(text.slice(cur.start, cur.end))) === JSON.stringify(v)
      if (!same) edits.push({ from: cur.start, to: cur.end, text: cur.type === 'arr' ? serialize(v, lineIndent(text, cur.start)) : JSON.stringify(v) })
    }
  }
  if (!added.length) return
  if (obj.lastEnd < 0) {
    edits.push({ from: obj.start + 1, to: obj.close, text: `\n${added.join(',\n')}\n${' '.repeat(closeIndent)}` })
  } else {
    edits.push({ from: obj.lastEnd, to: obj.lastEnd, text: `,\n${added.join(',\n')}` })
  }
}

function mergeText(text, frag) {
  const tree = parse(text)
  if (tree.type !== 'obj') throw new Error('locale root is not an object')
  const edits = []
  collect(text, tree, frag, '', edits)
  edits.sort((a, b) => b.from - a.from)
  let out = text
  for (const e of edits) out = out.slice(0, e.from) + e.text + out.slice(e.to)
  return out
}

if (!existsSync(fragDir)) {
  console.log('no i18n/fragments — nothing to merge')
  process.exit(0)
}

const namespaces = readdirSync(fragDir).filter((d) => statSync(join(fragDir, d)).isDirectory()).sort()
const locales = readdirSync(localeDir).filter((f) => f.endsWith('.json')).sort()
let changed = 0

for (const file of locales) {
  const path = join(localeDir, file)
  const before = readFileSync(path, 'utf8')
  let text = before
  for (const ns of namespaces) {
    const frag = join(fragDir, ns, file)
    if (existsSync(frag)) text = mergeText(text, JSON.parse(readFileSync(frag, 'utf8')))
  }
  JSON.parse(text) // результат обязан остаться валидным JSON
  if (text !== before) {
    changed++
    if (check) console.log(`not merged: ${file}`)
    else writeFileSync(path, text)
  }
}

console.log(`${namespaces.length} fragment set(s), ${locales.length} locales, ${changed} ${check ? 'out of date' : 'updated'}`)
if (check && changed) process.exit(1)
