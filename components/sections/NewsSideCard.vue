<script setup lang="ts">
import type { NewsCard } from '~/composables/useData'
const props = defineProps<{ item: NewsCard }>()
const { t } = useI18n()
const { tx, locale } = useLocalized()
const localePath = useLocalePath()
const date = computed(() => formatDate(props.item.date, locale.value))
</script>

<template>
  <article class="lift zoom group relative flex items-center gap-3.5 rounded-[12px] bg-ink-700 p-2.5">
    <div class="h-[92px] w-[120px] shrink-0 overflow-hidden rounded-lg bg-ink-600">
      <NewsCover :src="item.thumb || item.img" :alt="tx(item.title)" :cat="item.cat" :width="240" :height="184" />
    </div>
    <div class="min-w-0">
      <p class="text-xs font-semibold text-accent">
        {{ t(`news.cats.${item.cat}`) }} · <time :datetime="item.date">{{ date }}</time>
      </p>
      <h3 class="mt-1 line-clamp-3 font-sans text-base font-semibold leading-snug text-txt group-hover:text-accent">
        <NuxtLink :to="localePath(`/news/${item.slug}`)" class="after:absolute after:inset-0 focus:outline-none">{{ tx(item.title) }}</NuxtLink>
      </h3>
    </div>
  </article>
</template>
