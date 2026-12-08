<script setup lang="ts">
import { BG_CONFIG, bgModelPublicPath } from '~/utils/bgModel'

const { t, locale } = useI18n()
const track = useTrack()
const localePath = useLocalePath()
const T = (k: string) => t(`tools.remove-background.${k}`)

const inputUrl = ref<string | null>(null)
const outputUrl = ref<string | null>(null)
const fileName = ref('image')
const busy = ref(false)
const progress = ref(0)
const stage = ref('')
const phase = ref<'download' | 'compute'>('compute') // download = %-бар, compute = живой индетерминированный
const error = ref('')
const pdfHint = ref(false) // ошибка «это PDF» — показать ссылку на PDF→JPG
const canRetry = ref(false)
// В аналитику: причина сбоя движка (без данных пользователя — только текст ошибки загрузки),
// чтобы понять, откуда ~17% «Couldn't load the engine» (22.10–11.11): CDN, обрыв, память.
const errorTrack = ref('')
const cutout = ref<Blob | null>(null)
const bgColor = ref('transparent')
let lastFile: File | null = null
// Запуск на примере, а не на своём фото — скачивание помечаем отдельно в аналитике.
const isSample = ref(false)
// Сторож «тишины»: пока качается модель, байты не приходят уже STALL_SOFT_MS —
// показываем «загрузка застряла» и кнопку перезапуска, не дожидаясь жёсткого таймаута.
const stalled = ref(false)
const result = ref<HTMLElement | null>(null)

// Квантованная модель (uint8) — заметно легче дефолтной ради быстрой первой загрузки.
// Если края будут грубоватыми — поменяй на 'isnet_fp16' (тяжелее, аккуратнее) в utils/bgModel.ts
// и KEYS в scripts/fetch-bg-model.mjs. Модель — со своего домена (/bg-model/), не с CDN imgly.
const imglyConfig = () => ({ ...BG_CONFIG, publicPath: bgModelPublicPath(location.origin) })

// Библиотека декодирует только png/jpeg/webp, а большие кадры на телефоне кладут
// вкладку по памяти (декод + RGBA-копии в полном размере). Всё остальное и всё
// крупнее этих порогов перегоняем в PNG через canvas до отправки в воркер.
const NATIVE = new Set(['image/png', 'image/jpeg', 'image/webp'])
const MAX_SIDE = 4096
const MAX_PIXELS = 16_000_000

// Инференс тяжёлый и блокирует главный поток → гоним его в Web Worker.
// Если воркер не поднялся (старый браузер) — откатываемся на инлайн-обрезку.
let worker: Worker | null = null
let workerFailed = false // конструктор Worker кинул — дальше только инлайн
// Модель качается и в фоне (preload), и прогресс от неё может прийти до выбора файла.
let downloading = false
let pending: { resolve: (b: Blob) => void; reject: (e: Error) => void } | null = null

const { $reloadIfStale: reloadIfStale } = useNuxtApp() as unknown as { $reloadIfStale: () => Promise<boolean> }

class EngineError extends Error {
  // true — не скачались модель/wasm (сеть, VPN, блокировщик), а не сломался сам движок
  constructor(message: string, readonly download = false) {
    super(message)
  }
}
class FormatError extends Error {}

// Сторож загрузки: если CDN подвис и не отдаёт ни байта, ни ошибки, промис висел
// вечно, а дропзона, пока busy, новые файлы не принимает — выход был только reload.
// Пульс берём из воркера: запросы к CDN в полёте и факт прихода байтов (progress
// библиотеки приходит лишь по целым кускам — на медленной сети раз в минуту+).
// Тишина 45 с при открытых запросах = обрыв. Без запросов в полёте (компиляция
// wasm, инференс) не следим: на слабом телефоне это законно долго.
const STALL_MS = 45_000
// Мягкий порог: 15 с без единого байта (или вообще без вестей от воркера до начала
// инференса) — человеку уже видно «висит». Аудит 25.11: 1 из 5 холодных прогонов
// молча стоял на «Removing background…» без % до ошибки.
const STALL_SOFT_MS = 15_000
let stallTimer: ReturnType<typeof setTimeout> | undefined
let softTimer: ReturnType<typeof setTimeout> | undefined
let inflight = 0
let computing = false // пошёл инференс — сеть больше не ждём
let sawNet = false // за этот прогон воркер уже ходил за файлами модели
let stallTracked = false
function armStall() {
  clearTimeout(stallTimer)
  clearTimeout(softTimer)
  stalled.value = false
  if (!pending || computing) return
  // После скачивания (запросов нет) идёт компиляция wasm и создание сессии — на слабом
  // телефоне это законно долго, там не следим. Следим, пока байты ждём или вестей не было вовсе.
  if (inflight || !sawNet) softTimer = setTimeout(() => {
    stalled.value = true
    if (!stallTracked) {
      stallTracked = true
      track('engine_stall', { seconds: STALL_SOFT_MS / 1000, inflight })
    }
  }, STALL_SOFT_MS)
  if (!inflight) return
  stallTimer = setTimeout(() => dropWorker(new EngineError('model download stalled', true)), STALL_MS)
}
// «Перезапустить» из застрявшей загрузки: новый воркер и тот же файл заново.
let restart = false
function restartStalled() {
  restart = true
  dropWorker(new EngineError('model download stalled (restarted)', true))
}

function onProgress(key: string, current: number, total: number) {
  if (pending) armStall() // любая весть от движка — не зависание
  if (key.startsWith('fetch')) {
    // Скачивание модели (первый раз ~56 МБ: модель ~44 + wasm ~12) — показываем реальный процент.
    downloading = current < total
    phase.value = 'download'
    stage.value = T('loadingEngine')
    progress.value = total ? Math.round((current / total) * 100) : 0
  } else {
    // Инференс — гранулярного % нет, показываем живой бегущий бар.
    downloading = false
    computing = true
    clearTimeout(softTimer)
    clearTimeout(stallTimer)
    stalled.value = false
    phase.value = 'compute'
    stage.value = T('removing')
  }
}

// Убить воркер целиком. Init в @imgly мемоизирован вместе с ошибкой: после одной
// сорвавшейся загрузки 56 МБ модели воркер так и отвечает ошибкой до перезагрузки
// страницы. Свежий воркер = свежее состояние модуля, ретрай снова качает модель.
function dropWorker(err?: Error) {
  clearTimeout(stallTimer)
  clearTimeout(softTimer)
  stalled.value = false
  inflight = 0
  worker?.terminate()
  worker = null
  downloading = false
  if (pending) {
    pending.reject(err || new EngineError('worker terminated'))
    pending = null
  }
}

function createWorker() {
  const w = new Worker(new URL('../workers/bgRemoval.worker.ts', import.meta.url), { type: 'module' })
  w.addEventListener('message', (e: MessageEvent) => {
    if (w !== worker) return // сообщения от уже убитого воркера
    const m = e.data
    if (m?.type === 'progress') onProgress(m.key, m.current, m.total)
    else if (m?.type === 'net') {
      inflight = m.inflight
      sawNet = true
      // Запросы за моделью пошли, а % от библиотеки ещё нет (он приходит по целым кускам) —
      // сразу показываем «загрузка движка 0%», а не немой «Removing background…».
      if (pending && inflight && !computing && phase.value !== 'download') {
        phase.value = 'download'
        stage.value = T('loadingEngine')
      }
      armStall()
    } else if (m?.type === 'ready') downloading = false
    else if (m?.type === 'done') {
      clearTimeout(stallTimer)
      clearTimeout(softTimer)
      pending?.resolve(m.blob)
      pending = null
    } else if (m?.type === 'error') {
      console.warn('[remove-background]', m.message)
      // Упал init (модель/рантайм) — воркер отравлен, меняем на новый.
      // Ошибка самого прогона (битая картинка) воркер не портит.
      // Сафари пишет «Load failed», Firefox — «NetworkError…», Chrome — «Failed to fetch».
      if (m.stage === 'init') dropWorker(new EngineError(m.message, !!m.download || /fetch|network|load failed/i.test(m.message)))
      else if (m.for === 'run' && pending) {
        pending.reject(new Error(m.message))
        pending = null
      }
    }
  })
  // OOM, 404 на чанке воркера/ORT, ошибка в модуле — сюда, а не в message.
  // Без этого обработчика спиннер крутился вечно.
  const onCrash = (e: Event) => {
    if (w !== worker) return
    console.warn('[remove-background] worker crashed', (e as ErrorEvent).message || e.type)
    dropWorker(new EngineError((e as ErrorEvent).message || e.type))
  }
  w.addEventListener('error', onCrash)
  w.addEventListener('messageerror', onCrash)
  w.postMessage({ type: 'preload' })
  return w
}

// Движок весит ~56 МБ (модель ~44 + wasm ORT ~12). Раньше грелся на onMounted, то есть
// любой, кто просто открыл страницу и ушёл, оплачивал его трафиком. Стартуем на первом
// признаке намерения: тап по дропзоне, перетаскивание файла, пример, вставка — а на
// десктопе ещё и заранее (prefetchOk ниже).
let inlineWarmed = false
function warmUp() {
  if (worker || workerFailed) return
  try {
    worker = createWorker()
  } catch {
    worker = null
    workerFailed = true
    if (inlineWarmed) return
    inlineWarmed = true
    // фолбэк-префетч на главном потоке
    import('@imgly/background-removal')
      .then(({ preload }) => preload(imglyConfig()).catch(() => {}))
      .catch(() => {})
  }
}

// Префетч на десктопе: курсор над дропзоной / фокус в ней или 3 с на видимой странице.
// Первый результат без него ~15–20 с, из них 7–11 с — скачивание модели (аудит 25.11).
// Никогда — на телефоне (грубый указатель или узкий экран), при «экономии трафика» и на 2g/3g.
function prefetchOk() {
  const c = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection
  if (c?.saveData || /(^|-)(2g|3g)$/.test(c?.effectiveType || '')) return false
  return matchMedia('(hover: hover) and (pointer: fine)').matches && !matchMedia('(max-width: 767px)').matches
}
function prefetch() {
  if (prefetchOk()) warmUp()
}
const PREFETCH_IDLE_MS = 3000
let idleTimer: ReturnType<typeof setTimeout> | undefined
function armIdle() {
  clearTimeout(idleTimer)
  if (document.visibilityState === 'visible') idleTimer = setTimeout(prefetch, PREFETCH_IDLE_MS)
}
onMounted(() => {
  if (!prefetchOk()) return
  armIdle()
  document.addEventListener('visibilitychange', armIdle)
})

onBeforeUnmount(() => {
  clearTimeout(idleTimer)
  document.removeEventListener('visibilitychange', armIdle)
  dropWorker()
  revoke()
})

function runInWorker(blob: Blob): Promise<Blob> {
  return new Promise((resolve, reject) => {
    pending = { resolve, reject }
    worker!.postMessage({ type: 'run', file: blob })
    armStall()
  })
}

// Инлайн-путь только для браузеров без module-воркеров. Мемо-ловушку init тут
// не обойти (модуль один на вкладку) — ретрай после сбоя загрузки поможет лишь
// после перезагрузки страницы.
async function runInline(blob: Blob): Promise<Blob> {
  const { removeBackground } = await import('@imgly/background-removal')
  return removeBackground(blob, { ...imglyConfig(), progress: onProgress }).catch((e: Error) => {
    throw /fetch|network|load failed/i.test(e?.message || '') ? new EngineError(e.message, true) : e
  })
}

async function decodeAny(file: Blob): Promise<ImageBitmap | HTMLImageElement> {
  try {
    return await createImageBitmap(file)
  } catch {
    // <img> декодирует больше, чем createImageBitmap в некоторых браузерах (SVG, HEIC в Safari).
    const url = URL.createObjectURL(file)
    try {
      const img = new Image()
      img.src = url
      await img.decode()
      return img
    } finally {
      URL.revokeObjectURL(url)
    }
  }
}

// png/jpeg/webp разумного размера уходят как есть, остальное — PNG через canvas.
async function prepareInput(file: File): Promise<Blob> {
  let src: ImageBitmap | HTMLImageElement
  try {
    src = await decodeAny(file)
  } catch {
    throw new FormatError()
  }
  const w = 'naturalWidth' in src ? src.naturalWidth : src.width
  const h = 'naturalHeight' in src ? src.naturalHeight : src.height
  if (!w || !h) throw new FormatError()
  const scale = Math.min(1, MAX_SIDE / Math.max(w, h), Math.sqrt(MAX_PIXELS / (w * h)))
  if (NATIVE.has(file.type) && scale >= 1) {
    if ('close' in src) src.close()
    return file
  }
  const c = document.createElement('canvas')
  c.width = Math.max(1, Math.round(w * scale))
  c.height = Math.max(1, Math.round(h * scale))
  const ctx = c.getContext('2d')!
  ctx.imageSmoothingQuality = 'high'
  ctx.drawImage(src, 0, 0, c.width, c.height)
  if ('close' in src) src.close()
  const out = await new Promise<Blob | null>((r) => c.toBlob(r, 'image/png'))
  c.width = c.height = 0 // отпускаем память канваса сразу, не дожидаясь GC
  if (!out) throw new FormatError()
  return out
}

function revoke() {
  if (inputUrl.value) URL.revokeObjectURL(inputUrl.value)
  if (outputUrl.value) URL.revokeObjectURL(outputUrl.value)
  inputUrl.value = null
  outputUrl.value = null
}

function reset() {
  applyReq++ // незавершённый applyBg от прошлого файла не должен лечь поверх нового
  revoke()
  cutout.value = null
  error.value = ''
  errorTrack.value = ''
  pdfHint.value = false
  canRetry.value = false
  // Если модель ещё качается в фоне — оставляем её %-бар, а не обнуляем.
  if (!downloading) {
    progress.value = 0
    phase.value = 'compute'
  }
  stage.value = ''
}

// Композитим вырезанный объект на выбранный фон (или оставляем прозрачным).
// Race-safe: при быстром перетаскивании колор-пикера устаревшие результаты отбрасываем,
// чтобы превью не «догоняло» с задержкой и не мигало устаревшим цветом.
let applyReq = 0
async function applyBg() {
  if (!cutout.value) return
  const req = ++applyReq
  let url: string
  if (bgColor.value === 'transparent') {
    url = URL.createObjectURL(cutout.value)
  } else {
    const img = await createImageBitmap(cutout.value)
    const c = document.createElement('canvas')
    c.width = img.width
    c.height = img.height
    const ctx = c.getContext('2d')!
    ctx.fillStyle = bgColor.value
    ctx.fillRect(0, 0, c.width, c.height)
    ctx.drawImage(img, 0, 0)
    const blob = await new Promise<Blob | null>((r) => c.toBlob(r, 'image/png'))
    url = blob ? URL.createObjectURL(blob) : URL.createObjectURL(cutout.value)
  }
  if (req !== applyReq) {
    URL.revokeObjectURL(url) // пришёл более новый вызов — этот результат устарел, чистим
    return
  }
  if (outputUrl.value) URL.revokeObjectURL(outputUrl.value)
  outputUrl.value = url
}

// Дебаунс для перетаскивания колор-пикера — не гоняем тяжёлый composite на каждое событие input.
let applyTimer: ReturnType<typeof setTimeout> | null = null
function applyBgDebounced() {
  if (applyTimer) clearTimeout(applyTimer)
  applyTimer = setTimeout(applyBg, 90)
}

// По GA в обрезку фона регулярно бросают PDF — вместо «не удалось прочитать»
// сразу ведём в PDF→JPG.
const isPdf = (f: File) => f.type === 'application/pdf' || /\.pdf$/i.test(f.name)

async function onFile(file: File) {
  if (busy.value) return
  if (isPdf(file)) {
    reset()
    error.value = T('errPdf')
    pdfHint.value = true
    return
  }
  lastFile = file
  warmUp() // на случай, если файл пришёл мимо дропзоны — без воркера ушли бы в инлайн
  reset()
  fileName.value = file.name.replace(/\.[^.]+$/, '') || 'image'
  busy.value = true
  computing = false
  sawNet = false
  stallTracked = false
  menuTracked = false
  if (!downloading) stage.value = T('removing') // сразу показываем лоадер, до первого progress-события
  else stage.value = T('loadingEngine')
  try {
    const input = await prepareInput(file)
    // Превью — из того же, что уйдёт в модель: AVIF/HEIC/огромный кадр уже перегнаны.
    inputUrl.value = URL.createObjectURL(input)
    const blob = worker ? await runInWorker(input) : await runInline(input)
    cutout.value = blob
    await applyBg()
    scrollToResult()
  } catch (err: any) {
    // «Перезапустить» в застрявшей загрузке — молча начинаем заново на свежем воркере.
    if (restart) {
      restart = false
      setTimeout(() => onFile(file))
      return
    }
    // Страница от прошлой сборки (файл воркера уже удалён) — перезагрузимся на свежую.
    if (err instanceof EngineError && (await reloadIfStale())) return
    if (err instanceof EngineError) {
      // Воркер уже убит; следующий заход поднимет новый и заново скачает модель.
      error.value = err.download ? T('errDownload') : T('errEngine')
      // Без URL и путей ресурсов — только суть, коротко.
      const why = String(err.message || 'unknown').replace(/https?:\/\/\S+/g, '').replace(/\/\S+/g, '').replace(/\s+/g, ' ').trim()
      errorTrack.value = `${err.download ? 'engine download' : 'engine'}: ${why.slice(0, 80) || 'unknown'}`
      canRetry.value = true
    } else {
      // Битый/неподдерживаемый файл ретраем не лечится — нужен другой файл.
      error.value = err instanceof FormatError ? T('errFormat') : T('errGeneric')
    }
  } finally {
    busy.value = false
    stage.value = ''
  }
}

// Правый клик / долгий тап по вырезу: отличаем «сохранил через меню» от «ушёл без скачивания».
// Один раз на выбранный файл (смена фона — тот же результат); примеры не считаем, как и tool_result.
let menuTracked = false
function onResultContextMenu() {
  if (menuTracked || isSample.value) return
  menuTracked = true
  track('result_contextmenu')
}

function retry() {
  if (lastFile) onFile(lastFile)
}

// «Скачать» оказывалась ниже экрана: на телефоне (~1290 px при высоте 844) и на ноутбуке
// 1366×768 (кнопка на y≈728–776 при вьюпорте 657) — 35% получивших вырез уходили без
// скачивания (Umami, 23–30.11.2026). Докручиваем к ней на любой ширине, плавно, если можно;
// если всё и так на экране (большой монитор) — не трогаем.
async function scrollToResult() {
  await nextTick()
  const el = result.value
  if (!el) return
  // Меряем после загрузки выреза: в одну колонку он добавляет ~300 px и сдвигал кнопку за край.
  await el.querySelector<HTMLImageElement>('[data-testid="bg-result-img"]')?.decode().catch(() => {})
  const r = el.getBoundingClientRect()
  if (r.top >= 0 && r.bottom <= innerHeight) return // уже на экране
  const header = document.querySelector('header')?.getBoundingClientRect().height || 0
  // Влезает целиком — показываем от картинки; не влезает — так, чтобы кнопка была у нижнего края.
  const top = r.height + header + 12 <= innerHeight ? r.top - header - 12 : r.bottom - innerHeight + 12
  const smooth = !matchMedia('(prefers-reduced-motion: reduce)').matches
  scrollTo({ top: scrollY + top, behavior: smooth ? 'smooth' : 'auto' })
}

// Примеры: попробовать без своего фото. Заодно греют модель — своё фото потом быстрее.
// Фото — CC0 с Wikimedia Commons, источники в public/samples/CREDITS.txt.
const SAMPLES = ['person', 'dog', 'cat'] as const
async function trySample(name: (typeof SAMPLES)[number]) {
  if (busy.value) return
  warmUp()
  window.dispatchEvent(new Event('cutbg:sample-selected')) // клик сам уходит в аналитику как sample_try
  try {
    const blob = await (await fetch(`/samples/${name}.webp`)).blob()
    isSample.value = true
    await onFile(new File([blob], `${name}-sample.webp`, { type: 'image/webp' }))
  } catch {
    error.value = T('errGeneric')
  }
}
function onUserFile(file: File) {
  isSample.value = false
  onFile(file)
}
</script>


<template>
  <section class="mx-auto max-w-3xl px-4 pt-12">
    <h1 class="text-3xl sm:text-4xl font-semibold tracking-tight">
      {{ $t('tools.remove-background.title') }}
    </h1>
    <p class="mt-3 text-[color:var(--muted)]">
      {{ $t('tools.remove-background.sub') }}
    </p>

      <DropZone
        :busy="busy" :has-file="!!(inputUrl || outputUrl)" :cta="T('cta')" :busy-label="T('busy')" :change-label="$t('common.changeImage')"
        :hint="T('hint')" @file="onUserFile"
        @pointerdown="warmUp" @dragenter="warmUp" @pointerenter="prefetch" @focusin="prefetch"
      >
        <div v-if="!inputUrl && !outputUrl && !busy && !error" class="text-center" data-testid="bg-samples">
          <p class="text-xs text-[color:var(--muted)]">{{ T('samples') }}</p>
          <div class="mt-2 flex justify-center gap-3">
            <button
              v-for="name in SAMPLES" :key="name" type="button" :data-testid="`bg-sample-${name}`"
              :aria-label="T(`sample_${name}`)" :title="T(`sample_${name}`)" data-track="sample_try" :data-track-label="name"
              class="w-16 h-16 rounded-lg overflow-hidden border border-[color:var(--border)] hover:ring-2 hover:ring-[color:var(--accent)] focus-visible:ring-2 focus-visible:ring-[color:var(--accent)] transition"
              @click.stop.prevent="trySample(name)"
            >
              <img :src="`/samples/${name}-thumb.webp`" alt="" width="64" height="64" loading="lazy" decoding="async" class="w-full h-full object-cover" />
            </button>
          </div>
        </div>

        <div v-if="busy" class="mt-6">
          <div class="flex items-center justify-center gap-2 mb-2 text-sm text-[color:var(--muted)]">
            <span class="inline-block w-4 h-4 rounded-full border-2 border-[color:var(--accent)] border-t-transparent animate-spin" />
            {{ stage }}<span v-if="phase === 'download'"> {{ progress }}%</span>
          </div>
          <div class="h-2 w-full rounded bg-[color:var(--surface-2)] overflow-hidden">
            <div
              v-if="phase === 'download'"
              class="h-full btn-accent transition-all duration-200"
              :style="{ width: progress + '%' }"
            />
            <div v-else class="h-full w-1/3 rounded btn-accent bg-loader" />
          </div>
          <div v-if="stalled" class="mt-3 text-sm text-center" data-testid="bg-stalled">
            <p class="text-[color:var(--muted)]">{{ T('stalled') }}</p>
            <button
              type="button" data-testid="bg-stalled-retry" @click.stop.prevent="restartStalled"
              class="mt-2 inline-flex items-center gap-1.5 rounded-lg border border-[color:var(--border)] px-3 py-1.5 font-semibold hover:bg-[color:var(--surface-2)] transition"
            >
              {{ T('retry') }}
            </button>
          </div>
        </div>

        <div v-if="error" class="mt-4 text-sm error" role="alert" :data-track-message="errorTrack || undefined">
          <p data-testid="bg-error" class="error">{{ error }}</p>
          <NuxtLink
            v-if="pdfHint" :to="localePath('/pdf-to-jpg')" data-testid="bg-pdf-link" @click.stop
            class="mt-2 inline-flex items-center gap-1.5 rounded-lg border border-[color:var(--danger)] px-3 py-1.5 font-semibold hover:bg-[color:var(--surface-2)] transition"
          >
            {{ T('pdfToJpg') }} →
          </NuxtLink>
          <button
            v-if="canRetry && !busy" type="button" data-testid="bg-retry" @click.stop.prevent="retry"
            class="mt-2 inline-flex items-center gap-1.5 rounded-lg border border-[color:var(--danger)] px-3 py-1.5 font-semibold hover:bg-[color:var(--surface-2)] transition"
          >
            {{ T('retry') }}
          </button>
        </div>
      </DropZone>

      <div ref="result">
      <div v-if="inputUrl || outputUrl" class="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
        <figure v-if="inputUrl" class="rounded-2xl border border-[color:var(--border)] bg-[color:var(--surface)] p-3">
          <figcaption class="text-xs text-[color:var(--muted-2)] mb-2">{{ T('original') }}</figcaption>
          <img :src="inputUrl" class="max-h-72 mx-auto object-contain rounded-lg" />
        </figure>
        <figure
          v-if="outputUrl"
          class="rounded-2xl border border-[color:var(--border)] p-3"
          style="background-image: conic-gradient(#eee 25%, #fff 0 50%, #eee 0 75%, #fff 0); background-size: 20px 20px"
        >
          <figcaption class="text-xs text-[color:var(--muted-2)] mb-2">{{ T('result') }}</figcaption>
          <img :src="outputUrl" data-testid="bg-result-img" class="max-h-72 mx-auto object-contain rounded-lg" @contextmenu="onResultContextMenu" />
        </figure>
      </div>

      <div v-if="cutout" class="mt-6 flex items-center justify-center gap-2 text-sm">
        <span class="text-[color:var(--muted)]">{{ T('bgLabel') }}</span>
        <button
          @click="bgColor = 'transparent'; applyBg()" :title="T('bgTransparent')"
          class="w-7 h-7 rounded border border-[color:var(--border)]"
          :class="bgColor === 'transparent' ? 'ring-2 ring-[color:var(--accent)]' : ''"
          style="background-image: conic-gradient(#eee 25%, #fff 0 50%, #eee 0 75%, #fff 0); background-size: 8px 8px"
        />
        <button
          @click="bgColor = '#ffffff'; applyBg()" :title="T('bgWhite')"
          class="w-7 h-7 rounded border border-[color:var(--border)] bg-[#ffffff]"
          :class="bgColor === '#ffffff' ? 'ring-2 ring-[color:var(--accent)]' : ''"
        />
        <button
          @click="bgColor = '#000000'; applyBg()" :title="T('bgBlack')"
          class="w-7 h-7 rounded border border-[color:var(--border)] bg-black"
          :class="bgColor === '#000000' ? 'ring-2 ring-[color:var(--accent)]' : ''"
        />
        <input type="color" v-model="bgColor" @input="applyBgDebounced()" :title="T('bgCustom')"
          class="w-7 h-7 rounded border border-[color:var(--border)] cursor-pointer" />
      </div>

      <p v-if="cutout && bgColor === 'transparent'" class="mt-3 text-center text-xs text-[color:var(--muted-2)] max-w-md mx-auto">
        {{ T('transparentNote') }}
      </p>

      <div v-if="outputUrl" class="mt-6 text-center">
        <a
          :href="outputUrl"
          :download="`${fileName}-nobg.png`"
          :data-track="isSample ? 'sample_download' : undefined"
          class="inline-block rounded-xl btn-accent px-6 py-3 font-semibold transition"
        >
          <Icon name="download" :size="18" :sw="2" class="inline-block align-middle mr-0.5" /> {{ T('download') }}
        </a>
      </div>
      </div>


    <div class="prose mt-16 max-w-none text-[color:var(--muted)]">
      <h2 class="text-xl font-bold text-[color:var(--text)]">{{ $t('tools.remove-background.howH2') }}</h2>
      <p>
        {{ $t('tools.remove-background.howP') }}
      </p>
      <h2 class="text-xl font-bold text-[color:var(--text)] mt-6">{{ $t('tools.remove-background.privH2') }}</h2>
      <p>
        {{ $t('tools.remove-background.privP') }}
      </p>
    </div>
  </section>
</template>
