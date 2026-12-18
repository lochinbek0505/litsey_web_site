<script setup lang="ts">
import type { NewsCard } from '~/composables/useData'
const { t } = useI18n()
const { tx } = useLocalized()
const localePath = useLocalePath()
useSeoMeta({ title: () => t('sitemap.seoTitle') })
const pages = [{ key: 'home', to: '/' }, ...MAIN_NAV, ...EXTRA_NAV]
const { data } = await useFetch<{ items: NewsCard[] }>('/api/public/news', { query: { limit: 60 }, default: () => ({ items: [] }) })
</script>

<template>
  <div>
    <PageHero :kicker="t('footer.sitemap')" :title="t('sitemap.title')" />
    <section class="bg-ink-900 py-14 md:py-20">
      <div class="container-x grid gap-10 md:grid-cols-[1fr_2fr]">
        <ul class="space-y-3">
          <li v-for="p in pages" :key="p.key">
            <NuxtLink :to="localePath(p.to)" class="inline-flex items-center gap-2 text-lg text-txt hover:text-accent"><Icon name="arrow-right" :size="16" class="text-accent" />{{ t(`nav.${p.key}`) }}</NuxtLink>
          </li>
        </ul>
        <div>
          <h2 class="font-serif text-2xl text-txt">{{ t('nav.news') }}</h2>
          <ul class="mt-4 space-y-2.5">
            <li v-for="n in data.items" :key="n.id">
              <NuxtLink :to="localePath(`/news/${n.slug}`)" class="text-txt-200 hover:text-accent">{{ tx(n.title) }}</NuxtLink>
            </li>
          </ul>
        </div>
      </div>
    </section>
  </div>
</template>
