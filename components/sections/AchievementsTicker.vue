<script setup lang="ts">
// Telegram kanalidagi haqiqiy sport/ta'lim yutuqlari — cheksiz lenta
const { t } = useI18n()
const { tx } = useLocalized()
const localePath = useLocalePath()
const { news } = useContent()
const items = computed(() => news.value.filter((n) => n.cat === 'sport' || n.cat === 'edu').slice(0, 10))
const paused = ref(false)
</script>

<template>
  <section class="bg-ink-900 pt-14" :aria-label="t('ticker.label')">
    <div class="container-x">
      <div class="flex items-stretch overflow-hidden rounded-[12px] border border-ink-600 bg-ink-800">
        <p class="relative z-10 flex shrink-0 items-center gap-2 bg-gold-500 px-4 text-sm font-semibold text-ink-950 sm:px-5">
          <Icon name="award" :size="18" /><span class="hidden sm:inline">{{ t('ticker.title') }}</span>
        </p>
        <div class="ticker relative flex-1 overflow-hidden py-3" @mouseenter="paused = true" @mouseleave="paused = false" @focusin="paused = true" @focusout="paused = false">
          <ul class="ticker-track flex w-max gap-10 pl-6" :class="paused ? 'paused' : ''">
            <li v-for="(n, i) in [...items, ...items]" :key="i" :aria-hidden="i >= items.length || undefined" class="flex items-center gap-3 whitespace-nowrap">
              <span class="h-1.5 w-1.5 rotate-45 bg-gold-500" aria-hidden="true" />
              <NuxtLink :to="localePath(`/news/${n.slug}`)" :tabindex="i >= items.length ? -1 : undefined" class="text-[15px] text-txt-100 transition-colors hover:text-accent">
                <span class="mr-2 text-xs font-semibold uppercase tracking-[.12em] text-accent">{{ t(`news.cats.${n.cat}`) }}</span>{{ tx(n.title) }}
              </NuxtLink>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.ticker { mask-image: linear-gradient(90deg, transparent, #000 4%, #000 96%, transparent); }
.ticker-track { animation: ticker 70s linear infinite; }
.ticker-track.paused { animation-play-state: paused; }
@keyframes ticker { to { transform: translateX(-50%); } }
@media (prefers-reduced-motion: reduce) {
  .ticker-track { animation: none; overflow-x: auto; }
}
</style>
