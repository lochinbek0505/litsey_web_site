<script setup lang="ts">
import type { DocumentItem } from '~/composables/useData'
const { t } = useI18n()
const { lt, locale } = useLocalized()
const route = useRoute()
const router = useRouter()
const localePath = useLocalePath()
useSeoMeta({ title: () => t('documents.seoTitle'), ogTitle: () => t('documents.title'), description: () => t('documents.lead') })

const { documents } = useContent()
const CATS = ['all', 'law', 'internal', 'form'] as const
type Cat = (typeof CATS)[number]
const valid = (c: unknown): Cat => ((CATS as readonly string[]).includes(String(c)) ? (c as Cat) : 'all')
const cat = ref<Cat>(valid(route.query.cat))
const query = ref('')
watch(cat, (c) => router.replace({ query: c === 'all' ? {} : { cat: c } }))
watch(() => route.query.cat, (c) => (cat.value = valid(c)))

const count = (c: Cat) => (c === 'all' ? documents.value.length : documents.value.filter((d) => d.cat === c).length)
const list = computed(() => {
  const q = query.value.trim().toLowerCase()
  return documents.value.filter(
    (d) => (cat.value === 'all' || d.cat === cat.value) && (!q || `${lt(d.title)} ${d.number ?? ''}`.toLowerCase().includes(q)),
  )
})
const ICON: Record<DocumentItem['kind'], string> = { lex: 'shield', page: 'file', print: 'download', request: 'mail', file: 'download' }
function action(d: DocumentItem) {
  if (d.kind === 'lex') return { href: d.url, label: t('documents.open'), icon: 'external' }
  if (d.kind === 'file') return { href: d.url, label: t('documents.download'), icon: 'download' }
  if (d.kind === 'request') return { to: localePath({ path: '/contact', query: { topic: 'other', doc: d.id } }), label: t('documents.request'), icon: 'mail' }
  if (d.kind === 'print') return { to: localePath(d.url!), label: t('documents.fill'), icon: 'arrow-right' }
  const [p, h] = d.url!.split('#')
  return { to: localePath({ path: p!, hash: h ? `#${h}` : undefined }), label: t('documents.view'), icon: 'arrow-right' }
}
</script>

<template>
  <div>
    <PageHero :kicker="t('documents.kicker')" :title="t('documents.title')" :lead="t('documents.lead')" :crumb="t('nav.documents')" />
    <section class="bg-ink-900 py-14 md:py-20">
      <div class="container-x grid gap-10 lg:grid-cols-[260px_1fr]">
        <!-- Kategoriyalar -->
        <aside class="lg:sticky lg:top-36 lg:self-start">
          <p class="kicker mb-3 hidden lg:block">{{ t('documents.categories') }}</p>
          <ul class="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 lg:mx-0 lg:flex-col lg:gap-1 lg:px-0" role="list">
            <li v-for="c in CATS" :key="c">
              <button
                type="button"
                class="flex w-full shrink-0 items-center justify-between gap-4 whitespace-nowrap rounded-btn border px-4 py-2.5 text-left text-[15px] font-medium transition-all lg:border-transparent"
                :class="cat === c ? 'border-gold-500 bg-ink-700 text-txt lg:border-l-4 lg:border-l-gold-500' : 'border-ink-600 text-txt-200 hover:bg-ink-800 hover:text-txt'"
                :aria-pressed="cat === c"
                @click="cat = c"
              >
                {{ t(`documents.cats.${c}`) }}
                <span class="inline-flex h-6 min-w-6 items-center justify-center rounded-chip px-1.5 text-xs font-semibold" :class="cat === c ? 'bg-gold-500 text-ink-950' : 'bg-ink-600 text-txt-300'">{{ count(c) }}</span>
              </button>
            </li>
          </ul>
          <div class="mt-6 hidden rounded-card border border-ink-600 p-5 text-sm text-txt-300 lg:block">
            <Icon name="shield" :size="22" class="text-accent" />
            <p class="mt-3">{{ t('documents.note') }}</p>
          </div>
        </aside>

        <div class="min-w-0">
          <div class="relative">
            <label for="doc-search" class="sr-only">{{ t('documents.search') }}</label>
            <Icon name="search" :size="18" class="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-txt-300" />
            <input
              id="doc-search"
              v-model="query"
              type="search"
              :placeholder="t('documents.search')"
              class="h-12 w-full rounded-btn border border-ink-500 bg-ink-800 pl-11 pr-4 text-txt placeholder:text-txt-400 focus:border-gold-500 focus:outline-none"
            >
          </div>

          <TransitionGroup v-if="list.length" tag="ul" name="list" class="relative mt-6 space-y-3" aria-live="polite">
            <li v-for="(d, i) in list" :key="d.id" :style="{ '--i': i }">
              <article class="lift group flex flex-col gap-4 rounded-card border border-ink-600 bg-ink-800 p-5 sm:flex-row sm:items-center">
                <span class="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-[12px] bg-ink-700 text-accent transition-colors group-hover:bg-gold-500 group-hover:text-ink-950">
                  <Icon :name="ICON[d.kind]" :size="22" />
                </span>
                <div class="min-w-0 flex-1">
                  <p class="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-txt-300">
                    <span class="font-semibold uppercase tracking-[.12em] text-accent">{{ t(`documents.cats.${d.cat}`) }}</span>
                    <span v-if="d.number">{{ d.number }}</span>
                    <time v-if="d.date" :datetime="d.date">{{ formatDate(d.date, locale) }}</time>
                    <span v-if="d.kind === 'lex'" class="inline-flex items-center gap-1"><Icon name="globe" :size="12" />lex.uz</span>
                  </p>
                  <h2 class="mt-1 font-sans text-[17px] font-semibold leading-snug text-txt">{{ lt(d.title) }}</h2>
                </div>
                <a
                  v-if="action(d).href"
                  :href="action(d).href"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="btn-arrow inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-btn border border-ink-400 px-4 text-sm font-semibold text-txt transition-colors hover:border-gold-500 hover:bg-gold-500 hover:text-ink-950"
                >
                  {{ action(d).label }} <Icon :name="action(d).icon" :size="15" />
                </a>
                <NuxtLink
                  v-else
                  :to="action(d).to!"
                  class="btn-arrow inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-btn border border-ink-400 px-4 text-sm font-semibold text-txt transition-colors hover:border-gold-500 hover:bg-gold-500 hover:text-ink-950"
                >
                  {{ action(d).label }} <Icon :name="action(d).icon" :size="15" />
                </NuxtLink>
              </article>
            </li>
          </TransitionGroup>
          <p v-else class="mt-14 text-center text-lg text-txt-300" role="status">{{ t('documents.empty') }}</p>
        </div>
      </div>
    </section>
  </div>
</template>
