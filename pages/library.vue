<script setup lang="ts">
import type { LibraryItem } from '~/composables/useData'
const { t } = useI18n()
const { tx } = useLocalized()
useSeoMeta({ title: () => t('library.seoTitle'), ogTitle: () => t('library.title'), description: () => t('library.lead') })

const CATS = ['all', 'law', 'edu', 'lib', 'lang'] as const
const cat = ref<(typeof CATS)[number]>('all')
const query = ref('')
const ICONS: Record<LibraryItem['cat'], string> = { law: 'file', edu: 'globe', lib: 'book', lang: 'book' }
const list = computed(() => {
  const q = query.value.trim().toLowerCase()
  return library.filter(
    (b) => (cat.value === 'all' || b.cat === cat.value) && (!q || `${b.title} ${b.author} ${tx(b.title)}`.toLowerCase().includes(q)),
  )
})
</script>

<template>
  <div>
    <PageHero :kicker="t('library.kicker')" :title="t('library.title')" :lead="t('library.lead')" :crumb="t('nav.library')">
      <dl class="mt-8 grid max-w-3xl gap-4 sm:grid-cols-3">
        <div class="rounded-card bg-ink-700 p-5">
          <dt class="text-xs font-semibold uppercase tracking-[.12em] text-txt-300">{{ t('library.fund') }}</dt>
          <dd class="mt-1 font-serif text-2xl text-txt">{{ t('library.fundValue') }}</dd>
        </div>
        <div class="rounded-card bg-ink-700 p-5">
          <dt class="text-xs font-semibold uppercase tracking-[.12em] text-txt-300">{{ t('library.seats') }}</dt>
          <dd class="mt-1 font-serif text-2xl text-txt">{{ t('library.seatsValue') }}</dd>
        </div>
        <div class="rounded-card bg-ink-700 p-5">
          <dt class="text-xs font-semibold uppercase tracking-[.12em] text-txt-300">{{ t('library.hoursTitle') }}</dt>
          <dd class="mt-1 text-[15px] font-medium text-txt">{{ t('library.hours') }}</dd>
        </div>
      </dl>
    </PageHero>
    <section class="bg-ink-900 py-14 md:py-20">
      <div class="container-x">
        <div class="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div role="group" :aria-label="t('news.filter')" class="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:flex-wrap sm:px-0">
            <Chip v-for="c in CATS" :key="c" :active="cat === c" @click="cat = c">{{ t(`library.cats.${c}`) }}</Chip>
          </div>
          <div class="relative lg:w-80">
            <label for="lib-search" class="sr-only">{{ t('library.search') }}</label>
            <Icon name="search" :size="18" class="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-txt-300" />
            <input id="lib-search" v-model="query" type="search" :placeholder="t('library.search')" class="h-11 w-full rounded-btn border border-ink-500 bg-ink-800 pl-11 pr-4 text-txt placeholder:text-txt-400 focus:border-gold-500 focus:outline-none">
          </div>
        </div>
        <ul v-if="list.length" class="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3" aria-live="polite">
          <li v-for="b in list" :key="b.id">
            <a :href="b.url" target="_blank" rel="noopener noreferrer" class="lift group flex h-full items-start gap-4 rounded-card bg-ink-700 p-5">
              <span class="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-btn bg-ink-600 text-accent"><Icon :name="ICONS[b.cat]" :size="22" /></span>
              <span class="min-w-0 flex-1">
                <span class="block text-xs font-semibold uppercase tracking-[.12em] text-txt-300">{{ t(`library.cats.${b.cat}`) }}</span>
                <span class="mt-1 block font-semibold leading-snug text-txt group-hover:text-accent">{{ tx(b.title) }}</span>
                <span class="mt-1 block text-sm text-txt-300">{{ b.author }}</span>
              </span>
              <Icon name="external" :size="16" class="mt-1 text-txt-300 group-hover:text-accent" />
              <span class="sr-only">({{ t('library.open') }})</span>
            </a>
          </li>
        </ul>
        <p v-else class="mt-14 text-center text-lg text-txt-300" role="status">{{ t('library.empty') }}</p>
      </div>
    </section>
  </div>
</template>
