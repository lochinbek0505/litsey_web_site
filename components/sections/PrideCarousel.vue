<script setup lang="ts">
const { t } = useI18n()
const { lt, tx } = useLocalized()
const idx = ref(0)
const dir = ref<'next' | 'prev'>('next')
const paused = ref(false)
const autoplay = ref(false)
const current = computed(() => pride[idx.value]!)
// progress chizig'ini qayta ishga tushirish uchun kalit
const tick = ref(0)
let timer: ReturnType<typeof setTimeout> | null = null

function schedule() {
  if (timer) clearTimeout(timer)
  if (!autoplay.value || paused.value) return
  timer = setTimeout(() => go(1), 6000)
}
function go(d: number, user = false) {
  dir.value = d > 0 ? 'next' : 'prev'
  idx.value = (idx.value + d + pride.length) % pride.length
  tick.value++
  if (user || autoplay.value) schedule()
}
function pick(i: number) {
  if (i === idx.value) return
  dir.value = i > idx.value ? 'next' : 'prev'
  idx.value = i
  tick.value++
  schedule()
}
// Hover/fokusda to'xtaydi; qayta davom etganda progress boshidan
watch(paused, (p) => {
  if (p) {
    if (timer) clearTimeout(timer)
  } else {
    tick.value++
    schedule()
  }
})

// Mobil: barmoq bilan surish
let x0: number | null = null
const onTouchStart = (e: TouchEvent) => (x0 = e.touches[0]?.clientX ?? null)
const onTouchEnd = (e: TouchEvent) => {
  if (x0 == null) return
  const dx = (e.changedTouches[0]?.clientX ?? x0) - x0
  if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1, true)
  x0 = null
}

onMounted(() => {
  autoplay.value = !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  schedule()
})
onBeforeUnmount(() => timer && clearTimeout(timer))
</script>

<template>
  <section
    v-if="pride.length"
    class="border-y border-ink-600 bg-ink-800 py-[72px]"
    aria-labelledby="pride-title"
    aria-roledescription="carousel"
    @mouseenter="paused = true"
    @mouseleave="paused = false"
    @focusin="paused = true"
    @focusout="paused = false"
  >
    <div class="container-x">
      <SectionHeading id="pride-title" v-reveal :kicker="t('pride.kicker')" :title="t('pride.title')">
        <div class="flex gap-2">
          <button type="button" class="inline-flex h-12 w-12 items-center justify-center rounded-full border border-ink-400 text-txt transition-colors hover:border-gold-500 hover:text-accent active:scale-95" :aria-label="t('pride.prev')" @click="go(-1, true)">
            <Icon name="arrow-left" :size="20" />
          </button>
          <button type="button" class="inline-flex h-12 w-12 items-center justify-center rounded-full bg-gold-500 text-ink-950 transition-transform hover:scale-105 active:scale-95" :aria-label="t('pride.next')" @click="go(1, true)">
            <Icon name="arrow-right" :size="20" />
          </button>
        </div>
      </SectionHeading>

      <div v-reveal="120" class="mt-7 grid gap-8 lg:grid-cols-[1.75fr_1fr]">
        <div class="relative overflow-hidden rounded-2xl bg-ink-600" @touchstart.passive="onTouchStart" @touchend="onTouchEnd">
          <Transition :name="`slide-${dir}`" mode="out-in">
            <article
              :key="current.id"
              class="flex flex-col gap-7 p-7 sm:flex-row"
              aria-roledescription="slide"
              :aria-label="`${idx + 1} / ${pride.length}`"
              aria-live="polite"
            >
              <div class="h-[260px] w-[220px] shrink-0 self-center overflow-hidden rounded-[12px] bg-ink-700 sm:self-start">
                <SmartImg v-if="current.img" :src="current.img" :alt="tx(current.name)" width="220" height="260" class="h-full w-full object-cover" />
                <div v-else class="flex h-full w-full flex-col items-center justify-center gap-2 bg-ink-700">
                  <span class="font-serif text-6xl text-accent" aria-hidden="true">{{ initials(current.name) }}</span>
                  <span class="text-sm font-semibold text-txt-300">{{ current.year }}</span>
                </div>
              </div>
              <div class="flex min-w-0 flex-col gap-3">
                <Chip as="span" active size="sm" class="self-start">{{ lt(current.tag) }}</Chip>
                <h3 class="font-serif text-[30px] leading-tight text-txt">{{ tx(current.name) }}</h3>
                <p class="font-semibold text-accent">{{ lt(current.path) }}</p>
                <blockquote class="font-serif text-[19px] italic leading-relaxed text-txt-100">“{{ lt(current.quote) }}”</blockquote>
                <p class="text-sm text-txt-200">
                  <span class="sr-only">{{ t('pride.ach') }}: </span>{{ current.ach.map((a) => lt(a)).join(' · ') }}
                </p>
              </div>
            </article>
          </Transition>
          <span class="absolute inset-x-0 bottom-0 h-[3px] bg-ink-500/60" aria-hidden="true">
            <span v-if="autoplay" :key="tick" class="autoplay-bar block h-full bg-gold-500" :class="paused ? 'paused' : ''" />
          </span>
        </div>

        <ul class="flex flex-col gap-2.5" :aria-label="t('pride.choose')">
          <li v-for="(p, i) in pride" :key="p.id">
            <button
              type="button"
              class="flex w-full items-center gap-3 rounded-[12px] px-3 py-2.5 text-left transition-all duration-300"
              :class="i === idx ? 'translate-x-1 bg-gold-500 text-ink-950' : 'bg-ink-700 text-txt hover:translate-x-1 hover:bg-ink-600'"
              :aria-pressed="i === idx"
              @click="pick(i)"
            >
              <span class="inline-flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-full font-serif text-lg" :class="i === idx ? 'bg-ink-800 text-accent' : 'bg-ink-600 text-accent'">
                <SmartImg v-if="p.img" :src="p.img" alt="" width="56" height="56" class="h-full w-full object-cover" />
                <span v-else aria-hidden="true">{{ initials(p.name) }}</span>
              </span>
              <span class="min-w-0">
                <span class="block truncate text-[15px] font-semibold">{{ tx(p.name) }}</span>
                <span class="block truncate text-[13px] opacity-85">{{ lt(p.tag) }}</span>
              </span>
            </button>
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>
