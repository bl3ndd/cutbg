<script setup lang="ts">
import { toCanvasReadable } from '~/utils/heic'
import { acceptsFile } from '~/utils/share'

const props = withDefaults(
  defineProps<{
    busy?: boolean
    hasFile?: boolean
    accept?: string
    cta?: string
    busyLabel?: string
    changeLabel?: string
    hint?: string
    multiple?: boolean
    /** Прогонять HEIC через декодер перед emit. Выключают тулы, которым нужен оригинал. */
    decode?: boolean
    /** Показать «работает офлайн». Только там, где обработка не догружает модули при выборе
     *  файла (сжатие, ресайз) — у HEIC, PDF и обрезки фона первый запуск качает движок. */
    offline?: boolean
  }>(),
  {
    accept: 'image/*',
    decode: true,
  },
)

const emit = defineEmits<{ file: [File]; files: [File[]] }>()
const { t } = useI18n()
const track = useTrack()
const dragging = ref(false)
const decoding = ref(false)

const working = computed(() => props.busy || decoding.value)
// Дефолтные подписи — из i18n (на английском те же «Choose an image» / «Working…» /
// «Choose another»); переданный проп по-прежнему важнее.
const label = computed(() =>
  working.value
    ? props.busyLabel ?? t('ui.site.dropzone.busy')
    : props.hasFile
      ? props.changeLabel ?? t('ui.site.dropzone.change')
      : props.cta ?? t('ui.site.dropzone.cta'),
)

// Поколение выбора: HEIC-декод долгий, и если за это время выбрали другой файл,
// старый декод не должен «доехать» и подменить его.
let gen = 0

async function emitFile(list?: FileList | File[] | null) {
  if (!list || !list.length) return
  // Пока страница считает прошлый файл — новый не принимаем (input в это время
  // тоже disabled; drop раньше проходил мимо этой блокировки).
  if (working.value) return
  const my = ++gen
  window.dispatchEvent(new Event('cutbg:file-selected'))
  track('file_selected', {
    count: list.length,
    file_ext: [...new Set(Array.from(list, (f) => fileExt(f.name)))].join(',').slice(0, 40),
    size_kb: Math.round(Array.from(list).reduce((a, f) => a + f.size, 0) / 1000),
  })
  let files = Array.from(list)
  if (props.decode) {
    decoding.value = true
    try {
      // Последовательно: развёрнутый 18-мегапиксельный кадр весит ~73 МБ,
      // параллельный батч кладёт вкладку на телефоне.
      // Не раскодировалось — отдаём оригинал, дальше страница покажет свою ошибку.
      const out: File[] = []
      for (const f of files) {
        out.push(await toCanvasReadable(f).catch(() => f))
        if (my !== gen) return
      }
      files = out
    } finally {
      if (my === gen) decoding.value = false
    }
  }
  if (my !== gen) return
  if (props.multiple) emit('files', files)
  else emit('file', files[0])
}
function onChange(e: Event) {
  const input = e.target as HTMLInputElement
  const list = input.files ? Array.from(input.files) : []
  // Сбрасываем value, иначе повторный выбор того же файла не даёт change.
  // File-объекты при этом остаются валидными — мы их уже скопировали.
  input.value = ''
  emitFile(list)
}
// Зона рендерится на сервере (без ClientOnly — иначе после гидрации она выпрыгивала
// и сдвигала страницу, CLS). Значит, файл можно выбрать ещё до гидрации, а change
// тогда никто не слушал. Забираем такой файл при монтировании.
const fileInput = ref<HTMLInputElement | null>(null)
onMounted(() => {
  const el = fileInput.value
  if (!el?.files?.length) return
  const list = Array.from(el.files)
  el.value = ''
  emitFile(list)
})

function onDrop(e: DragEvent) {
  dragging.value = false
  emitFile(e.dataTransfer?.files)
}

// Ctrl/Cmd+V в любом месте страницы: скриншот или скопированная картинка идёт в тул,
// как при drop. Только файлы, которые тул принимает: вставку текста в поля не трогаем.
function onPaste(e: ClipboardEvent) {
  const files = Array.from(e.clipboardData?.files || []).filter((f) => acceptsFile(props.accept, f))
  if (!files.length || working.value) return
  e.preventDefault()
  emitFile(props.multiple ? files : files.slice(0, 1))
}
const pasteKey = ref('Ctrl+V')
onMounted(() => {
  document.addEventListener('paste', onPaste)
  if (/Mac|iPhone|iPad/.test(navigator.platform)) pasteKey.value = '⌘V'
})
onBeforeUnmount(() => document.removeEventListener('paste', onPaste))

// Пришли со страницы /share (?shared=1): забираем присланные через «Поделиться»
// файлы и отдаём странице так же, как при drop. Кеш чистим сразу — файлы
// одноразовые, а перезагрузка тула не должна подсовывать их снова. Без
// параметра ничего не делаем и в Cache Storage не лезем.
// Флаг — через currentSearchParams(), а не useRoute()/location: при гидрации
// query на мгновение пропадает, и прямой заход по ?shared=1 файл бы не подхватил.
onMounted(async () => {
  if (currentSearchParams().get('shared') !== '1') return
  // ?shared в адресе не трогаем: роутер при гидрации сам переписывает URL и
  // гонялся бы с нами. Он безвреден — кеш уже пуст, повторно ничего не подхватится.
  const files = (await readSharedFiles()).filter((f) => acceptsFile(props.accept, f))
  await clearSharedFiles()
  if (files.length) emitFile(props.multiple ? files : files.slice(0, 1))
})
</script>

<template>
  <div
    data-dropzone
    class="canvas-grid mt-8 rounded-xl border transition-colors"
    :class="dragging ? 'border-[color:var(--accent)]' : 'border-[color:var(--border)]'"
    @dragenter.prevent="dragging = true"
    @dragover.prevent="dragging = true"
    @dragleave.prevent="dragging = false"
    @drop.prevent="onDrop"
  >
    <!-- Пока файла нет — холст и есть страница. Как только он появился, шапка
         ужимается: дальше главный объект на экране — сама картинка. -->
    <div class="px-4 text-center" :class="hasFile ? 'py-4' : 'py-10'">
      <label class="cursor-pointer inline-block">
        <input ref="fileInput" type="file" :accept="accept" :multiple="multiple" class="hidden" @change="onChange" :disabled="working" />
        <span class="btn-accent inline-flex items-center gap-2 rounded-lg px-6 py-3 font-semibold">
          <Icon name="image" :size="18" :sw="1.8" /> {{ label }}
        </span>
      </label>
      <p v-if="!hasFile" class="eyebrow mt-4">
        {{ t('dropzone.orDrag') }}<span class="hidden [@media(hover:hover)_and_(pointer:fine)]:inline">, {{ t('dropzone.orPaste', { key: pasteKey }) }}</span><template v-if="hint"> · {{ hint }}</template>
      </p>
      <!-- Главное обещание продукта стоит там, где человек отдаёт файл, а не в подвале. -->
      <p v-if="!hasFile" class="mt-2 text-xs text-[color:var(--muted-2)]">
        {{ t('trust.inBrowser') }} · {{ t('trust.noUpload') }} ·
        <a href="https://github.com/bl3ndd/cutbg" target="_blank" rel="noopener" class="link-accent">{{ t('trust.openSource') }}</a>
      </p>
      <!-- Не «верьте нам», а как проверить самому: страница уже загружена, сеть не нужна. -->
      <p v-if="!hasFile && offline" data-testid="airplane-check" class="mt-1 text-xs text-[color:var(--muted)]">✈︎ {{ t('trust.offline') }}</p>
    </div>

    <div v-if="$slots.default" class="slot-band border-t border-[color:var(--border)] px-4 py-5">
      <slot />
    </div>
  </div>
</template>
