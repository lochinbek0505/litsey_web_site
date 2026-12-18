<script setup lang="ts">
// "Kursant kuni" — kun tartibi, hozirgi vaqtdagi mashg'ulot jonli belgilanadi (Samarqand vaqti)
import { useNow } from '@vueuse/core'
const { t } = useI18n()
const { objs } = useTmList()
const routine = computed(() => objs('education.routine'))
const ICONS = ['sun', 'users', 'book', 'clock', 'target', 'file', 'moon']
const now = useNow({ interval: 30_000 })
const mounted = ref(false)
onMounted(() => (mounted.value = true))

const minutes = (hm: string) => {
  const [h, m] = hm.split(':').map(Number)
  return h! * 60 + m!
}
// Samarqand: UTC+5
const tashkentMin = computed(() => {
  const d = now.value
  return ((d.getUTCHours() + 5) % 24) * 60 + d.getUTCMinutes()
})
const currentIdx = computed(() => {
  if (!mounted.value) return -1
  const m = tashkentMin.value
  let idx = routine.value.length - 1
  routine.value.forEach((r, i) => {
    if (m >= minutes(r.time!)) idx = i
  })
  return m < minutes(routine.value[0]!.time!) ? routine.value.length - 1 : idx
})
const selected = ref<number | null>(null)
const shown = computed(() => selected.value ?? (currentIdx.value < 0 ? 2 : currentIdx.value))
const clock = computed(() => {
  const m = tashkentMin.value
  return `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`
})
</script>

<template>
  <section class="bg-ink-900 py-20" aria-labelledby="day-title">
    <div class="container-x">
      <SectionHeading id="day-title" v-reveal :kicker="t('day.kicker')" :title="t('day.title')">
        <p v-if="mounted" class="flex items-center gap-2 text-sm text-txt-300">
          <span class="relative flex h-2 w-2"><span class="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-600 opacity-70" /><span class="relative inline-flex h-2 w-2 rounded-full bg-green-600" /></span>
          {{ t('day.now', { time: clock }) }}
        </p>
      </SectionHeading>

      <div v-reveal="100" class="mt-10 grid gap-8 lg:grid-cols-[1.4fr_1fr]">
        <!-- Vaqt shkalasi -->
        <ol class="relative grid grid-cols-1 gap-2 sm:grid-cols-7 sm:gap-0">
          <span class="absolute left-0 right-0 top-[27px] hidden h-0.5 bg-ink-600 sm:block" aria-hidden="true" />
          <li v-for="(r, i) in routine" :key="i" class="relative">
            <button
              type="button"
              class="group flex w-full items-center gap-4 rounded-[12px] p-2 text-left transition-colors sm:flex-col sm:gap-2 sm:text-center"
              :class="shown === i ? 'bg-ink-800 sm:bg-transparent' : 'hover:bg-ink-800 sm:hover:bg-transparent'"
              :aria-pressed="shown === i"
              @click="selected = i"
              @mouseenter="selected = i"
            >
              <span
                class="relative z-10 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 transition-all duration-300"
                :class="shown === i ? 'scale-110 border-gold-500 bg-gold-500 text-ink-950 shadow-lift' : i === currentIdx ? 'border-gold-500 bg-ink-900 text-accent' : 'border-ink-500 bg-ink-900 text-txt-300 group-hover:border-gold-500'"
              >
                <Icon :name="ICONS[i] ?? 'clock'" :size="17" />
              </span>
              <span class="font-serif text-lg" :class="shown === i ? 'text-accent' : 'text-txt'">{{ r.time }}</span>
              <span v-if="i === currentIdx" class="rounded-chip bg-green-600 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-white">{{ t('day.nowBadge') }}</span>
            </button>
          </li>
        </ol>

        <!-- Tanlangan mashg'ulot -->
        <div class="relative overflow-hidden rounded-2xl border border-ink-600 bg-ink-800 p-7">
          <span class="absolute -right-6 -top-10 font-serif text-[140px] leading-none text-gold-500/10" aria-hidden="true">{{ routine[shown]?.time?.slice(0, 2) }}</span>
          <Transition name="swap" mode="out-in">
            <div :key="shown" class="relative">
              <p class="kicker">{{ routine[shown]?.time }}</p>
              <p class="mt-2 font-serif text-[28px] leading-tight text-txt">{{ routine[shown]?.text }}</p>
              <p class="mt-3 text-txt-300">{{ t(`day.desc.${shown}`) }}</p>
            </div>
          </Transition>
        </div>
      </div>
    </div>
  </section>
</template>
