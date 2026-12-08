import type { PDFDocument } from 'pdf-lib'

export type PdfTranslate = (key: string, params?: Record<string, unknown>) => string

// Ошибка, текст которой можно показать пользователю. message — английский текст
// (как раньше), key/params — ключ ui.pdf.errors.* для перевода на странице:
// утилиты не видят useI18n, переводит pdfErrorMessage(err, fallback, t).
// file — имя файла из пачки (merge), чтобы сказать, какой именно запаролен.
export class PdfToolError extends Error {
  override name = 'PdfToolError'
  constructor(
    readonly base: string,
    readonly key?: string,
    readonly params?: Record<string, unknown>,
    readonly file?: string,
  ) {
    super(file ? `“${file}”: ${base}` : base)
  }

  /** Та же ошибка, привязанная к имени файла. */
  inFile(name: string): PdfToolError {
    return new PdfToolError(this.base, this.key, this.params, name)
  }

  /** Та же ошибка без имени файла — для аналитики, имя файла туда не шлём. */
  withoutFile(): PdfToolError {
    return new PdfToolError(this.base, this.key, this.params)
  }

  translate(t?: PdfTranslate): string {
    if (!t || !this.key) return this.message
    const msg = t(this.key, this.params)
    return this.file ? t('ui.pdf.errors.inFile', { name: this.file, msg }) : msg
  }
}

export const ENCRYPTED_MSG =
  'This PDF is password-protected or encrypted. Remove the protection first (open it and save or print it as a new PDF), then try again.'

// pdf-lib не умеет расшифровывать: с ignoreEncryption он «успешно» грузит файл,
// но копирует зашифрованные потоки без ключа — на выходе мусор. Поэтому грузим
// с ignoreEncryption (чтобы прочитать флаг) и отказываем явно.
export async function loadEditablePdf(bytes: ArrayBuffer | Uint8Array): Promise<PDFDocument> {
  const { PDFDocument } = await import('pdf-lib')
  const doc = await PDFDocument.load(bytes, { ignoreEncryption: true })
  if (doc.isEncrypted) throw new PdfToolError(ENCRYPTED_MSG, 'ui.pdf.errors.encrypted')
  return doc
}

// Показываем свой текст ошибки, остальное (битый файл, внутренности pdf-lib) — общим.
// С t — переводим по ключу ошибки; без t — английский текст.
export function pdfErrorMessage(err: unknown, fallback: string, t?: PdfTranslate): string {
  return err instanceof PdfToolError ? err.translate(t) : fallback
}

// Токен запуска: новый файл/настройка во время обработки делает старый прогон
// устаревшим — его результат выбрасываем, иначе он перетрёт свежий.
// Имя отдельное от utils/run-guard.ts намеренно: там start() отдаёт isStale,
// здесь — isCurrent; при общем имени авто-импорт Nuxt подставлял бы не тот.
export function createPdfRunGuard() {
  let current = 0
  return {
    start() {
      const id = ++current
      return () => id === current
    },
  }
}

// «Начать с»: пустое поле в v-model.number даёт '' и нумерация шла бы с «0»
// ('' + 0), отрицательное/дробное/NaN — тоже мусор. Всё невалидное → 1.
export function startNumber(v: unknown): number {
  return typeof v === 'number' && Number.isInteger(v) && v >= 0 ? v : 1
}

// Перед copyPages: pdf-lib тащит в новый файл всё, на что ссылается страница. Ссылка
// «на страницу 3» с оставленной страницы (/Dest, GoTo), виджет формы через /Parent → /Kids
// или цепочка статьи (/B) приносят с собой целую удалённую страницу вместе с текстом —
// невидимо, но читаемо (найдено 13.11.2026: delete-pdf-pages, split-pdf). Внутренние
// переходы после копирования и так ломаются, поля формы тоже теряются, так что
// отрезаем эти связи у всех страниц исходника — ничего видимого не пропадает.
export async function detachPages(doc: PDFDocument): Promise<void> {
  const { PDFName, PDFDict, PDFArray } = await import('pdf-lib')
  const N = (s: string) => PDFName.of(s)
  for (const page of doc.getPages()) {
    page.node.delete(N('B'))
    const annots = page.node.lookupMaybe(N('Annots'), PDFArray)
    if (!annots) continue
    const kept = []
    for (let i = 0; i < annots.size(); i++) {
      const raw = annots.get(i)
      const a = doc.context.lookupMaybe(raw, PDFDict)
      if (!a) continue
      const sub = a.lookupMaybe(N('Subtype'), PDFName)?.asString()
      const action = a.lookupMaybe(N('A'), PDFDict)
      const goTo = action?.lookupMaybe(N('S'), PDFName)?.asString() === '/GoTo'
      if (sub === '/Link' && (a.has(N('Dest')) || goTo)) continue
      a.delete(N('Parent'))
      a.delete(N('P'))
      kept.push(raw)
    }
    page.node.set(N('Annots'), doc.context.obj(kept))
  }
}
