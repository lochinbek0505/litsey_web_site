<script setup lang="ts">
import type { NewsCard } from '~/composables/useData'
const props = defineProps<{ item: NewsCard; headingLevel?: 'h3' | 'h2' }>()
const { t } = useI18n()
const { tx, locale } = useLocalized()
const localePath = useLocalePath()
const date = computed(() => formatDate(props.item.date, locale.value))
</script>

<template>
  <article class="lift zoom group relative h-[420px] overflow-hidden rounded-card bg-ink-800 md:h-[460px]">
    <div class="absolute inset-0"><NewsCover :src="item.img" :alt="tx(item.title)" :cat="item.cat" :width="1200" :height="800" sizes="sm:100vw lg:700px" /></div>
    <div class="absolute inset-x-0 bottom-0 h-[78%] bg-gradient-to-t from-ink-950/95 via-ink-950/60 to-transparent" aria-hidden="true" />
    <div class="scope-dark absolute inset-x-0 bottom-0 p-6 md:p-8">
      <div class="mb-4 flex flex-wrap items-center gap-3 text-[13px] text-txt-200">
        <Chip as="span" active size="sm">{{ t(`news.cats.${item.cat}`) }}</Chip>
        <time :datetime="item.date">{{ date }}</time>
        <span aria-hidden="true">·</span>
        <span class="inline-flex items-center gap-1"><Icon name="eye" :size="14" />{{ t('news.views', { n: formatNumber(item.views, locale) }) }}</span>
      </div>
      <component :is="headingLevel ?? 'h3'" class="font-serif text-2xl leading-snug text-txt md:text-[30px]">
        <NuxtLink :to="localePath(`/news/${item.slug}`)" class="after:absolute after:inset-0 focus:outline-none">{{ tx(item.title) }}</NuxtLink>
      </component>
      <p v-if="item.excerpt" class="mt-3 line-clamp-2 max-w-2xl text-[15px] text-txt-100">{{ tx(item.excerpt) }}</p>
    </div>
  </article>
</template>
