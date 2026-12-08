// Web Worker: гоняем @imgly/background-removal вне главного потока, чтобы UI не фризил.
import { removeBackground, preload } from '@imgly/background-removal'
import { BG_CONFIG, bgModelPublicPath } from '../utils/bgModel'

const ctx = self as unknown as Worker

// Библиотека мемоизирует init по JSON.stringify(config): функция в ключ не попадает,
// поэтому preload и run делят один init — и прогресс шлёт колбэк того, кто стартовал
// первым (обычно preload). Раньше preload шёл без колбэка → бар скачивания не появлялся
// никогда. Теперь колбэк один на всё и всегда постит наружу.
const progress = (key: string, current: number, total: number) => {
  ctx.postMessage({ type: 'progress', key, current, total })
}
// Модель и wasm ORT — со своего домена (public/bg-model/), не с CDN imgly: его режут
// VPN/блокировщики. Библиотеке нужен абсолютный publicPath.
const config = { ...BG_CONFIG, publicPath: bgModelPublicPath(self.location.origin), progress }

// Пульс сети для сторожа зависаний на странице. Библиотека шлёт progress только
// по завершении целого куска модели, а куски качает параллельно — на медленном
// мобильном интернете первое событие может прийти через минуту+. Поэтому считаем
// сами: сколько запросов за моделью в полёте и что байты реально идут. Тело ответа
// пропускаем через поток как есть — библиотеке отдаём обычный Response.
const MODEL_URL = bgModelPublicPath(self.location.origin)
// Сеть подвела (обрыв, блок, не-200) — странице это «не скачалась модель», а не «сломался движок».
let netFailed = false
let inflight = 0
let lastBeat = 0
const net = (beat = false) => {
  const now = Date.now()
  if (beat && now - lastBeat < 1000) return
  lastBeat = now
  ctx.postMessage({ type: 'net', inflight })
}
const origFetch = self.fetch.bind(self)
self.fetch = async (input: RequestInfo | URL, init?: RequestInit) => {
  const url = typeof input === 'string' ? input : input instanceof URL ? input.href : input.url
  if (!url.startsWith(MODEL_URL)) return origFetch(input, init)
  inflight++
  net()
  const done = () => {
    inflight--
    net()
  }
  let res: Response
  try {
    res = await origFetch(input, init)
  } catch (err) {
    netFailed = true
    done()
    throw err
  }
  if (!res.ok) netFailed = true
  if (!res.body) {
    done()
    return res
  }
  const reader = res.body.getReader()
  const body = new ReadableStream({
    async pull(c) {
      try {
        const { done: end, value } = await reader.read()
        if (end) {
          c.close()
          done()
          return
        }
        net(true)
        c.enqueue(value)
      } catch (err) {
        netFailed = true
        c.error(err)
        done()
      }
    },
    cancel(reason) {
      done()
      return reader.cancel(reason)
    },
  })
  return new Response(body, { status: res.status, statusText: res.statusText, headers: res.headers })
}

// Мемо кеширует и упавший промис: после неудачной загрузки модели этот воркер
// мёртв навсегда. Поэтому ошибку init помечаем — страница пересоздаёт воркер.
let initPromise: Promise<void> | null = null
const init = () => (initPromise ??= preload(config))

ctx.onmessage = async (e: MessageEvent) => {
  const msg = e.data
  let stage: 'init' | 'run' = 'init'
  try {
    if (msg?.type === 'preload') {
      await init()
      ctx.postMessage({ type: 'ready' })
      return
    }
    if (msg?.type === 'run') {
      await init()
      stage = 'run'
      const blob = await removeBackground(msg.file, config)
      ctx.postMessage({ type: 'done', blob })
    }
  } catch (err: unknown) {
    ctx.postMessage({
      type: 'error',
      stage,
      for: msg?.type,
      download: stage === 'init' && netFailed,
      message: (err as Error)?.message || 'Background removal failed',
    })
  }
}
