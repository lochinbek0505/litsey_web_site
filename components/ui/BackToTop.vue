<script setup lang="ts">
const { t } = useI18n()
const { y } = useWindowScroll()
const { height } = useWindowSize()
const docH = ref(1)
onMounted(() => {
  const update = () => (docH.value = Math.max(1, document.documentElement.scrollHeight - window.innerHeight))
  update()
  useResizeObserver(document.body, update)
})
const visible = computed(() => y.value > height.value * 0.8)
const progress = computed(() => Math.min(1, y.value / docH.value))
const C = 2 * Math.PI * 20
function toTop() {
  window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
}
</script>

<template>
  <Transition name="swap">
    <button
      v-if="visible"
      type="button"
      class="fixed bottom-5 right-5 z-40 inline-flex h-12 w-12 items-center justify-center rounded-full bg-ink-700 text-accent shadow-lift transition-transform hover:-translate-y-1 sm:bottom-8 sm:right-8"
      :aria-label="t('common.toTop')"
      @click="toTop"
    >
      <svg class="absolute inset-0 -rotate-90" viewBox="0 0 48 48" aria-hidden="true">
        <circle cx="24" cy="24" r="20" fill="none" stroke="currentColor" stroke-opacity=".18" stroke-width="2.5" />
        <circle cx="24" cy="24" r="20" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" :stroke-dasharray="C" :stroke-dashoffset="C * (1 - progress)" />
      </svg>
      <Icon name="arrow-left" :size="18" class="rotate-90" />
    </button>
  </Transition>
</template>
