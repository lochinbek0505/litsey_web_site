<script setup lang="ts">
/** Yangilik muqovasi. Rasmsiz e'lonlar uchun — litsey belgisi bilan bezatilgan muqova */
import type { NewsCat } from '~/composables/useData'
const props = withDefaults(defineProps<{ src?: string | null; alt?: string; cat: NewsCat; width?: number; height?: number; sizes?: string; preload?: boolean }>(), {
  src: null,
  alt: '',
  width: 600,
  height: 400,
  sizes: undefined,
  preload: false,
})
const { t } = useI18n()
const ICON: Record<NewsCat, string> = { events: 'star', sport: 'award', edu: 'book', notice: 'mail' }
const icon = computed(() => ICON[props.cat] ?? 'file')
</script>

<template>
  <SmartImg v-if="src" :src="src" :alt="alt" :width="width" :height="height" :sizes="sizes" :preload="preload" class="h-full w-full object-cover" />
  <div v-else class="scope-dark relative flex h-full w-full items-center justify-center overflow-hidden bg-ink-800" role="img" :aria-label="alt || t(`news.cats.${cat}`)">
    <svg class="absolute inset-0 h-full w-full opacity-[.07]" aria-hidden="true"><defs><pattern id="nc-p" width="18" height="18" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="18" stroke="#F2B705" stroke-width="3" /></pattern></defs><rect width="100%" height="100%" fill="url(#nc-p)" /></svg>
    <div class="relative flex flex-col items-center gap-3 text-center">
      <span class="inline-flex h-14 w-14 items-center justify-center rounded-full border border-ink-500 text-accent"><Icon :name="icon" :size="24" /></span>
      <span class="text-xs font-semibold uppercase tracking-[.16em] text-txt-300">{{ t(`news.cats.${cat}`) }}</span>
    </div>
  </div>
</template>
