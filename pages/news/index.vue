<script setup lang="ts">
import type { NewsCat, NewsCard } from '~/composables/useData'
const { t } = useI18n()
const route = useRoute()
const router = useRouter()
useSeoMeta({ title: () => t('news.title'), ogTitle: () => t('news.title'), description: () => t('news.seoDesc') })

const PAGE = 9
const validCat = (c: unknown): 'all' | NewsCat => ((NEWS_CATS as string[]).includes(String(c)) ? (c as NewsCat) : 'all')
const cat = ref<'all' | NewsCat>(validCat(route.query.cat))
const query = ref(typeof route.query.q === 'string' ? route.query.q : '')
const debounced = refDebounced(query, 300)
const shown = ref(PAGE)

// Server tomonida filtr, qidiruv va sahifalash — Telegram'dan kelgan yangi postlar darhol ko'rinadi
const { data, pending } = await useFetch<{ total: number; items: NewsCard[] }>('/api/public/news', {
  key: 'news-list',
  query: computed(() => ({ cat: cat.value === 'all' ? undefined : cat.value, q: debounced.value || undefined, limit: shown.value })),
  default: () => ({ total: 0, items: [] }),
})

watch([cat, debounced], () => {
  shown.value = PAGE
  router.replace({ query: { ...(cat.value !== 'all' && { cat: cat.value }), ...(debounced.value && { q: debounced.value }) } })
})
watch(() => route.query.cat, (c) => (cat.value = validCat(c)))
</script>

<template>
  <div>
    <PageHero :kicker="t('news.kicker')" :title="t('news.title')" :lead="t('news.seoDesc')" :crumb="t('nav.news')" />
    <section class="bg-ink-900 py-14 md:py-20">
      <div class="container-x">
        <div class="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <NewsFilter v-model="cat" />
          <div class="relative lg:w-80">
            <label for="news-search" class="sr-only">{{ t('news.search') }}</label>
            <Icon name="search" :size="18" class="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-txt-300" />
            <input
              id="news-search"
              v-model="query"
              type="search"
              :placeholder="t('news.search')"
              class="h-11 w-full rounded-btn border border-ink-500 bg-ink-800 pl-11 pr-4 text-txt placeholder:text-txt-400 focus:border-gold-500 focus:outline-none"
            >
          </div>
        </div>

        <ul v-if="data.items.length" class="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3" aria-live="polite" :aria-busy="pending">
          <li v-for="n in data.items" :key="n.id"><NewsCard :item="n" /></li>
        </ul>
        <p v-else-if="!pending" class="mt-14 text-center text-lg text-txt-300" role="status">{{ t('news.empty') }}</p>

        <div v-if="data.total > data.items.length" class="mt-12 flex justify-center">
          <BaseButton variant="outline" size="lg" :disabled="pending" @click="shown += PAGE">{{ pending ? t('common.loading') : t('news.loadMore') }}</BaseButton>
        </div>
      </div>
    </section>
  </div>
</template>
