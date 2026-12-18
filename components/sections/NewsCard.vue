<script setup lang="ts">
import type { NewsCard } from '~/composables/useData'
const props = defineProps<{ item: NewsCard }>()
const { t } = useI18n()
const { tx, locale } = useLocalized()
const localePath = useLocalePath()
const date = computed(() => formatDate(props.item.date, locale.value))
</script>

<template>
  <article class="lift zoom group relative flex h-full flex-col overflow-hidden rounded-card bg-ink-700">
    <div class="relative aspect-[16/10] overflow-hidden bg-ink-600">
      <NewsCover :src="item.thumb || item.img" :alt="tx(item.title)" :cat="item.cat" :width="600" :height="375" />
      <Chip as="span" active size="sm" class="absolute left-4 top-4">{{ t(`news.cats.${item.cat}`) }}</Chip>
      <span v-if="item.photos > 1" class="absolute right-4 top-4 inline-flex items-center gap-1 rounded-chip bg-ink-950/80 px-2.5 py-1 text-xs font-semibold text-txt">
        <Icon name="image" :size="13" />{{ item.photos }}
      </span>
    </div>
    <div class="flex flex-1 flex-col p-5">
      <p class="flex flex-wrap items-center gap-2 text-[13px] text-txt-300">
        <time :datetime="item.date">{{ date }}</time><span aria-hidden="true">·</span>
        <span class="inline-flex items-center gap-1"><Icon name="eye" :size="13" />{{ formatNumber(item.views, locale) }}</span>
      </p>
      <h3 class="mt-2 line-clamp-3 font-sans text-[17px] font-semibold leading-snug text-txt group-hover:text-accent">
        <NuxtLink :to="localePath(`/news/${item.slug}`)" class="after:absolute after:inset-0 focus:outline-none">{{ tx(item.title) }}</NuxtLink>
      </h3>
      <p v-if="item.excerpt" class="mt-2 line-clamp-2 text-[15px] text-txt-300">{{ tx(item.excerpt) }}</p>
    </div>
  </article>
</template>
