<script setup lang="ts">
import { getTool } from '~/utils/tools'
import { searchTools, splitKeywords, type SearchDoc } from '~/utils/search'

// Поиск по тулам: поле в шапке (до lg — лупа, раскрывается поверх шапки) и поле на главной.
// Паттерн — ARIA combobox со списком: фокус остаётся в поле, по вариантам ходим стрелками
// (aria-activedescendant), Enter открывает тул, Esc закрывает. Всё на клиенте, в HTML
// страницы до ввода — только само поле: на SEO-разметку не влияет.
const props = defineProps<{ variant: 'header' | 'home' }>()

const { t, te } = useI18n()
const localePath = useLocalePath()
const route = useRoute()
const tools = useLocalizedTools()
const track = useTrack()

const docs = computed<SearchDoc[]>(() =>
  tools.value.map((tool) => {
    const en = getTool(tool.slug)!
    const kwKey = `ui.search.kw.${tool.slug}`
    return {
      slug: tool.slug,
      title: tool.title,
      description: tool.description,
      extra: [en.title, en.keyword, ...en.keywords, ...(te(kwKey) ? splitKeywords(t(kwKey)) : [])],
    }
  }),
)

const q = ref('')
const open = ref(false)
const active = ref(-1)
const expanded = ref(false) // только шапка, до lg: поле раскрыто поверх логотипа и меню
const results = computed(() => searchTools(q.value, docs.value))
const empty = computed(() => q.value.trim().length > 0 && results.value.length === 0)

const id = `tool-search-${props.variant}`
const listId = `${id}-list`
const optId = (i: number) => `${id}-opt-${i}`

const input = ref<HTMLInputElement>()
const toggle = ref<HTMLButtonElement>()
const root = ref<HTMLElement>()

watch(q, () => {
  open.value = q.value.trim().length > 0
  active.value = results.value.length ? 0 : -1
})

// «Каких тулов ищут»: запрос без результатов, когда человек перестал печатать (не на каждую букву).
const sent = new Set<string>()
let timer: ReturnType<typeof setTimeout> | undefined
function reportEmpty() {
  clearTimeout(timer)
  const query = q.value.trim().replace(/\s+/g, ' ').slice(0, 50)
  if (!empty.value || query.length < 2 || sent.has(query.toLowerCase())) return
  sent.add(query.toLowerCase())
  track('search_no_results', { query, source: props.variant })
}
watch(q, () => {
  clearTimeout(timer)
  if (empty.value) timer = setTimeout(reportEmpty, 1200)
})

function close() {
  open.value = false
  active.value = -1
}

function collapse(refocus = true) {
  close()
  if (!expanded.value) return
  expanded.value = false
  q.value = ''
  if (refocus) nextTick(() => toggle.value?.focus())
}

function go(i: number) {
  const r = results.value[i]
  if (!r) return
  navigateTo(localePath(`/${r.slug}`))
}

function scrollActive() {
  nextTick(() => document.getElementById(optId(active.value))?.scrollIntoView({ block: 'nearest' }))
}

function onKeydown(e: KeyboardEvent) {
  const n = results.value.length
  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
    e.preventDefault()
    if (!q.value.trim()) return
    if (!open.value) open.value = true
    if (!n) return
    const step = e.key === 'ArrowDown' ? 1 : -1
    active.value = active.value < 0 ? (step > 0 ? 0 : n - 1) : (active.value + step + n) % n
    scrollActive()
  } else if (e.key === 'Enter') {
    e.preventDefault()
    if (n && open.value) go(Math.max(active.value, 0))
    else reportEmpty()
  } else if (e.key === 'Escape') {
    e.preventDefault()
    if (expanded.value) collapse()
    else if (open.value) close()
    else if (q.value) q.value = ''
    else input.value?.blur()
  }
}

// Фокус ушёл из блока (Tab, клик мимо) — список прячем.
// Проверяем после тика: лупа при раскрытии пропадает из DOM, и Chrome шлёт focusout ещё до того,
// как фокус перешёл в поле, — без отсрочки поле тут же схлопывалось обратно.
function onFocusout() {
  setTimeout(() => {
    if (root.value?.contains(document.activeElement)) return
    close()
    reportEmpty()
    if (expanded.value && !q.value) collapse(false)
  })
}

function expand() {
  expanded.value = true
  nextTick(() => input.value?.focus())
}

// После перехода на тул — поле чистое и закрытое.
watch(
  () => route.path,
  () => {
    clearTimeout(timer)
    q.value = ''
    close()
    expanded.value = false
    input.value?.blur()
  },
)

// Ctrl+K / ⌘K — только у поля в шапке (оно есть на всех страницах).
const hint = ref('')
const ready = ref(false) // для e2e: до гидрации v-model не видит ввод
function onGlobalKey(e: KeyboardEvent) {
  if (e.key.toLowerCase() !== 'k' || !(e.metaKey || e.ctrlKey) || e.altKey || e.shiftKey) return
  e.preventDefault()
  if (input.value && input.value.offsetParent !== null) {
    input.value.focus()
    input.value.select()
  } else expand()
}
onMounted(() => {
  ready.value = true
  if (props.variant !== 'header') return
  window.addEventListener('keydown', onGlobalKey)
  if (matchMedia('(hover: hover) and (pointer: fine)').matches)
    hint.value = /Mac|iPhone|iPad/.test(navigator.platform) ? '⌘K' : 'Ctrl K'
})
onBeforeUnmount(() => {
  window.removeEventListener('keydown', onGlobalKey)
  clearTimeout(timer)
})
</script>

<template>
  <div
    ref="root"
    :class="variant === 'header'
      ? (expanded ? 'absolute inset-x-0 top-0 h-16 z-20 flex items-center gap-2 bg-[color:var(--bg)] px-4' : 'relative')
      : 'relative max-w-xl'"
    :data-testid="id"
    :data-ready="ready || undefined"
    @focusout="onFocusout"
  >
    <!-- Шапка до lg: только лупа. -->
    <button
      v-if="variant === 'header' && !expanded"
      ref="toggle"
      type="button"
      class="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[color:var(--border)] bg-[color:var(--surface)] text-[color:var(--muted)] hover:border-[color:var(--accent)] transition"
      :aria-label="t('ui.search.open')"
      :data-testid="`${id}-toggle`"
      @click="expand"
    >
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
    </button>

    <div
      class="relative"
      :class="variant === 'header' ? (expanded ? 'flex-1' : 'hidden lg:block w-56') : ''"
    >
      <svg
        class="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[color:var(--muted-2)]"
        :width="variant === 'home' ? 18 : 16" :height="variant === 'home' ? 18 : 16"
        viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"
      ><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
      <input
        :id="id"
        ref="input"
        v-model="q"
        type="search"
        role="combobox"
        aria-autocomplete="list"
        :aria-expanded="open"
        :aria-controls="listId"
        :aria-activedescendant="open && active >= 0 ? optId(active) : undefined"
        :aria-label="t('ui.search.label')"
        :placeholder="t('ui.search.placeholder')"
        autocomplete="off"
        autocapitalize="off"
        spellcheck="false"
        enterkeyhint="go"
        class="w-full rounded-lg border border-[color:var(--border)] bg-[color:var(--surface)] text-[color:var(--text)] placeholder:text-[color:var(--muted-2)] outline-none focus:border-[color:var(--accent)] transition-colors [&::-webkit-search-cancel-button]:hidden"
        :class="variant === 'home' ? 'pl-10 pr-4 py-3 text-base' : 'pl-9 pr-14 py-1.5 text-base lg:text-sm'"
        :data-testid="`${id}-input`"
        @keydown="onKeydown"
        @focus="open = q.trim().length > 0"
      />
      <kbd
        v-if="hint && variant === 'header' && !q"
        class="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 hidden lg:block rounded border border-[color:var(--border)] px-1.5 text-[11px] leading-5 text-[color:var(--muted-2)] font-sans"
        aria-hidden="true"
      >{{ hint }}</kbd>

      <!-- mousedown.prevent: клик по варианту не уводит фокус из поля, иначе список закрылся бы раньше клика. -->
      <div
        v-show="open"
        :id="listId"
        role="listbox"
        :aria-label="t('ui.search.label')"
        class="absolute left-0 right-0 top-full mt-1.5 z-30 max-h-[min(70vh,28rem)] overflow-y-auto rounded-xl border border-[color:var(--border)] bg-[color:var(--surface)] p-1.5 shadow-lg"
        :class="variant === 'header' && !expanded ? 'lg:left-auto lg:w-96' : ''"
        @mousedown.prevent
      >
        <NuxtLink
          v-for="(r, i) in results"
          :id="optId(i)"
          :key="r.slug"
          :to="localePath(`/${r.slug}`)"
          role="option"
          tabindex="-1"
          :aria-selected="i === active"
          class="flex items-center gap-3 rounded-lg px-2.5 py-2"
          :class="i === active ? 'bg-[color:var(--surface-2)]' : ''"
          :data-testid="`${id}-option`"
          @mousemove="active = i"
        >
          <ToolIcon :slug="r.slug" :tile="32" :radius="7" :size="17" />
          <span class="min-w-0">
            <span class="block text-sm font-semibold leading-snug text-[color:var(--text)]">{{ r.title }}</span>
            <span class="block text-xs leading-snug text-[color:var(--muted)] truncate">{{ r.description }}</span>
          </span>
        </NuxtLink>
        <p v-if="empty" class="px-2.5 py-2 text-sm text-[color:var(--muted)]" :data-testid="`${id}-empty`">
          {{ t('ui.search.noResults', { q: q.trim() }) }}
        </p>
      </div>
    </div>

    <button
      v-if="variant === 'header' && expanded"
      type="button"
      class="shrink-0 inline-flex items-center justify-center w-9 h-9 rounded-lg text-[color:var(--muted)] hover:text-[color:var(--text)]"
      :aria-label="t('ui.search.close')"
      @click="collapse()"
    >
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" /></svg>
    </button>

    <!-- Для скринридера: сколько нашлось. role=status, не alert — alert в main аналитика считает ошибкой тула. -->
    <span role="status" class="sr-only">{{ open ? (empty ? t('ui.search.noResults', { q: q.trim() }) : t('ui.search.count', { n: results.length })) : '' }}</span>
  </div>
</template>
