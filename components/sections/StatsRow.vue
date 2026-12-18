<script setup lang="ts">
import { useIntersectionObserver } from '@vueuse/core'
const { t } = useI18n()
const { lt } = useLocalized()
const el = ref<HTMLElement | null>(null)
const visible = ref(false)
const { stop } = useIntersectionObserver(
  el,
  ([entry]) => {
    if (entry?.isIntersecting) {
      visible.value = true
      stop()
    }
  },
  { threshold: 0.3 },
)
</script>

<template>
  <section v-show="stats.length" ref="el" class="bg-ink-900 pt-40 sm:pt-36" :aria-label="t('home.stats.label')">
    <h2 class="sr-only">{{ t('home.stats.label') }}</h2>
    <ul class="container-x grid grid-cols-2 gap-4 lg:grid-cols-4">
      <li v-for="(s, i) in stats" :key="s.key" v-reveal="i * 110">
        <StatCard :value="s.value" :suffix="s.suffix" :label="lt(s.label) || t(`home.stats.${s.key}`)" :start="visible" />
      </li>
    </ul>
  </section>
</template>
