<script setup lang="ts">
interface Hit {
  group: 'pages' | 'news' | 'staff' | 'documents' | 'library'
  title: string
  sub?: string
  to: string
  external?: boolean
  hay: string
}
const { t } = useI18n()
const { lt, tx, locale } = useLocalized()
const { searchOpen, linkTo } = useNav()
const router = useRouter()
const localePath = useLocalePath()
const { news, staff, documents } = useContent()
const q = ref('')
const active = ref(0)
const input = ref<HTMLInputElement | null>(null)

const norm = (s: string) => s.toLocaleLowerCase().replace(/[ʻʼ‘’'`]/g, '').replace(/\s+/g, ' ')

const index = computed<Hit[]>(() => {
  const hits: Hit[] = []
  const add = (h: Omit<Hit, 'hay'>) => hits.push({ ...h, hay: norm(`${h.title} ${h.sub ?? ''}`) })
  for (const m of MENU) {
    add({ group: 'pages', title: t(`nav.${m.key}`), to: localePath(m.to) })
    m.cols?.forEach((c) => c.links.forEach((l) => !l.external && add({ group: 'pages', title: t(l.label), sub: t(`nav.${m.key}`), to: linkTo(l.to) as string })))
  }
  for (const e of EXTRA_NAV) add({ group: 'pages', title: t(`nav.${e.key}`), to: localePath(e.to) })
  for (const n of news.value) add({ group: 'news', title: tx(n.title), sub: formatDate(n.date, locale.value), to: localePath(`/news/${n.slug}`) })
  for (const s of staff.value) add({ group: 'staff', title: tx(s.name), sub: lt(s.role), to: localePath({ path: '/staff', query: { dept: s.dept } }) })
  for (const d of documents.value) {
    const ext = d.kind === 'lex'
    add({ group: 'documents', title: lt(d.title), sub: d.number || t(`documents.cats.${d.cat}`), to: ext ? d.url! : d.kind === 'file' ? d.url! : localePath(d.kind === 'request' ? '/documents' : d.url!), external: ext || d.kind === 'file' })
  }
  for (const b of library) add({ group: 'library', title: tx(b.title), sub: b.author, to: b.url, external: true })
  return hits
})

const results = computed(() => {
  const terms = norm(q.value.trim()).split(' ').filter(Boolean)
  if (!terms.length) return []
  const found = index.value.filter((h) => terms.every((w) => h.hay.includes(w)))
  const groups = ['pages', 'documents', 'news', 'staff', 'library'] as const
  return groups
    .map((g) => ({ g, items: found.filter((h) => h.group === g).slice(0, 6) }))
    .filter((x) => x.items.length)
})
const flat = computed(() => results.value.flatMap((r) => r.items))
watch(q, () => (active.value = 0))

function go(h: Hit | undefined) {
  if (!h) return
  searchOpen.value = false
  if (h.external) window.open(h.to, '_blank', 'noopener')
  else router.push(h.to)
}
function onKey(e: KeyboardEvent) {
  if (e.key === 'ArrowDown') {
    e.preventDefault()
    active.value = Math.min(flat.value.length - 1, active.value + 1)
  } else if (e.key === 'ArrowUp') {
    e.preventDefault()
    active.value = Math.max(0, active.value - 1)
  } else if (e.key === 'Enter') {
    e.preventDefault()
    go(flat.value[active.value])
  } else if (e.key === 'Escape') searchOpen.value = false
}
watch(active, async () => {
  await nextTick()
  document.getElementById(`sr-${active.value}`)?.scrollIntoView({ block: 'nearest' })
})

// Global tugmalar: Ctrl/⌘+K va "/"
function globalKey(e: KeyboardEvent) {
  const tag = (e.target as HTMLElement)?.tagName
  const typing = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || (e.target as HTMLElement)?.isContentEditable
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault()
    searchOpen.value = !searchOpen.value
  } else if (e.key === '/' && !typing) {
    e.preventDefault()
    searchOpen.value = true
  }
}
onMounted(() => window.addEventListener('keydown', globalKey))
onBeforeUnmount(() => window.removeEventListener('keydown', globalKey))
watch(searchOpen, async (v) => {
  document.documentElement.style.overflow = v ? 'hidden' : ''
  if (v) {
    q.value = ''
    await nextTick()
    input.value?.focus()
  }
})
</script>

<template>
  <Teleport to="body">
    <Transition name="fade">
      <div v-if="searchOpen" class="fixed inset-0 z-[85] flex items-start justify-center bg-ink-950/80 px-4 pt-[10vh] backdrop-blur-sm" @click.self="searchOpen = false">
        <div role="dialog" aria-modal="true" :aria-label="t('search.title')" class="w-full max-w-2xl overflow-hidden rounded-2xl border border-ink-600 bg-ink-800 shadow-lift" @keydown="onKey">
          <div class="flex items-center gap-3 border-b border-ink-600 px-5">
            <Icon name="search" :size="20" class="text-accent" />
            <label for="site-search" class="sr-only">{{ t('search.title') }}</label>
            <input
              id="site-search"
              ref="input"
              v-model="q"
              type="search"
              autocomplete="off"
              role="combobox"
              aria-controls="search-results"
              :aria-expanded="flat.length > 0"
              :aria-activedescendant="flat.length ? `sr-${active}` : undefined"
              :placeholder="t('search.placeholder')"
              class="h-16 flex-1 bg-transparent text-lg text-txt placeholder:text-txt-400 focus:outline-none"
            >
            <kbd class="rounded border border-ink-500 px-2 py-0.5 text-xs text-txt-300">Esc</kbd>
          </div>
          <div id="search-results" role="listbox" class="max-h-[60vh] overflow-y-auto p-2">
            <p v-if="!q.trim()" class="px-4 py-8 text-center text-txt-300">{{ t('search.hint') }}</p>
            <p v-else-if="!flat.length" class="px-4 py-8 text-center text-txt-300" role="status">{{ t('search.empty', { q }) }}</p>
            <template v-for="r in results" v-else :key="r.g">
              <p class="px-3 pb-1 pt-3 text-[11px] font-semibold uppercase tracking-[.14em] text-txt-300">{{ t(`search.groups.${r.g}`) }}</p>
              <template v-for="h in r.items" :key="h.to + h.title">
                <button
                  :id="`sr-${flat.indexOf(h)}`"
                  type="button"
                  role="option"
                  :aria-selected="active === flat.indexOf(h)"
                  class="flex w-full items-center justify-between gap-4 rounded-btn px-3 py-2.5 text-left transition-colors"
                  :class="active === flat.indexOf(h) ? 'bg-ink-700' : 'hover:bg-ink-700'"
                  @mouseenter="active = flat.indexOf(h)"
                  @click="go(h)"
                >
                  <span class="min-w-0">
                    <span class="block truncate font-medium text-txt">{{ h.title }}</span>
                    <span v-if="h.sub" class="block truncate text-xs text-txt-300">{{ h.sub }}</span>
                  </span>
                  <Icon :name="h.external ? 'external' : 'arrow-right'" :size="15" :class="active === flat.indexOf(h) ? 'text-accent' : 'text-txt-400'" />
                </button>
              </template>
            </template>
          </div>
          <div class="flex items-center gap-4 border-t border-ink-600 px-5 py-2.5 text-xs text-txt-300">
            <span><kbd class="font-sans">↑↓</kbd> {{ t('search.nav') }}</span>
            <span><kbd class="font-sans">Enter</kbd> {{ t('search.go') }}</span>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>
