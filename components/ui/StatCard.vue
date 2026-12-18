<script setup lang="ts">
const props = withDefaults(defineProps<{ value: number; label: string; suffix?: string; start?: boolean }>(), {
  suffix: '',
  start: false,
})
const { locale } = useI18n()
const current = ref(0)
let raf = 0

function run() {
  if (import.meta.server) return
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (reduce) {
    current.value = props.value
    return
  }
  const t0 = performance.now()
  const dur = 1600
  const tick = (t: number) => {
    const p = Math.min(1, (t - t0) / dur)
    current.value = Math.round(props.value * (1 - Math.pow(1 - p, 3)))
    if (p < 1) raf = requestAnimationFrame(tick)
  }
  raf = requestAnimationFrame(tick)
}

watch(
  () => props.start,
  (v) => v && run(),
  { immediate: true },
)
// SSR'da yakuniy qiymat, mount'dan keyin 0 dan boshlab sanaladi
const armed = ref(false)
onMounted(() => (armed.value = true))
onBeforeUnmount(() => cancelAnimationFrame(raf))
const shown = computed(() => formatNumber(armed.value ? current.value : props.value, locale.value))
</script>

<template>
  <div class="lift group relative overflow-hidden rounded-[12px] bg-ink-700 p-[22px]">
    <p class="font-serif text-[38px] leading-tight text-txt transition-colors duration-300 group-hover:text-accent md:text-[42px]">
      <span aria-hidden="true">{{ shown }}{{ suffix }}</span>
      <span class="sr-only">{{ formatNumber(value, locale) }}{{ suffix }}</span>
    </p>
    <p class="mt-1 text-txt-300">{{ label }}</p>
  </div>
</template>
