<script setup lang="ts">
import type { LiveToast } from '~/plugins/live.client'
const { t } = useI18n()
const { tx } = useLocalized()
const localePath = useLocalePath()
const toasts = useState<LiveToast[]>('live-toasts', () => [])
const close = (id: number) => (toasts.value = toasts.value.filter((x) => x.id !== id))
</script>

<template>
  <div class="pointer-events-none fixed bottom-5 left-5 z-[60] flex w-[min(380px,calc(100vw-2.5rem))] flex-col gap-3" aria-live="polite">
    <TransitionGroup name="swap">
      <div v-for="x in toasts" :key="x.id" class="pointer-events-auto flex gap-3 rounded-card border border-ink-600 bg-ink-800 p-4 shadow-lift" role="status">
        <span class="relative mt-1 flex h-2.5 w-2.5 shrink-0"><span class="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-600 opacity-70" /><span class="relative inline-flex h-2.5 w-2.5 rounded-full bg-green-600" /></span>
        <div class="min-w-0 flex-1">
          <p class="text-xs font-semibold uppercase tracking-[.12em] text-accent">{{ x.cat === 'notice' ? t('live.notice') : t('live.news') }}</p>
          <NuxtLink v-if="x.slug" :to="localePath(`/news/${x.slug}`)" class="mt-1 line-clamp-2 block font-semibold leading-snug text-txt hover:text-accent" @click="close(x.id)">{{ tx(x.title) }}</NuxtLink>
        </div>
        <button type="button" class="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-txt-300 hover:text-txt" :aria-label="t('common.close')" @click="close(x.id)"><Icon name="close" :size="15" /></button>
      </div>
    </TransitionGroup>
  </div>
</template>
