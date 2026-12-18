<script setup lang="ts">
import type { NewsCat } from '~/composables/useData'
const model = defineModel<'all' | NewsCat>({ required: true })
const { t } = useI18n()
</script>

<template>
  <div role="group" :aria-label="t('news.filter')" class="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
    <Chip v-for="c in ['all', ...NEWS_CATS] as const" :key="c" :active="model === c" @click="model = c">{{ t(`news.cats.${c}`) }}</Chip>
  </div>
</template>
