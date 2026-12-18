<script setup lang="ts">
const { t } = useI18n()
const videoOpen = ref(false)

// Rasm sichqonchaga qarab biroz og'adi (faqat aniq ko'rsatkichli qurilmalarda)
const frame = ref<HTMLElement | null>(null)
const tilt = reactive({ x: 0, y: 0 })
let canTilt = false
onMounted(() => {
  canTilt = window.matchMedia('(hover: hover) and (pointer: fine)').matches && !window.matchMedia('(prefers-reduced-motion: reduce)').matches
})
function onMove(e: PointerEvent) {
  if (!canTilt || !frame.value) return
  const r = frame.value.getBoundingClientRect()
  tilt.x = ((e.clientX - r.left) / r.width - 0.5) * 2
  tilt.y = ((e.clientY - r.top) / r.height - 0.5) * 2
}
function onLeave() {
  tilt.x = 0
  tilt.y = 0
}
const tiltStyle = computed(() => ({
  transform: `perspective(1100px) rotateY(${tilt.x * 4}deg) rotateX(${-tilt.y * 4}deg)`,
}))
const imgStyle = computed(() => ({ transform: `translate3d(${tilt.x * -10}px, ${tilt.y * -8}px, 0) scale(1.04)` }))
</script>

<template>
  <section class="relative bg-ink-800" aria-labelledby="hero-title">
    <div class="container-x grid items-center gap-12 pb-16 pt-12 md:pb-20 md:pt-16 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
      <div class="flex flex-col gap-6">
        <p v-reveal class="kicker flex items-center gap-3"><span class="h-px w-10 bg-gold-500" aria-hidden="true" />{{ t('home.hero.kicker') }}</p>
        <h1 id="hero-title" class="font-serif text-[40px] leading-[1.05] text-txt sm:text-[52px] lg:text-h1">
          <span v-reveal="120" class="block">{{ t('home.hero.title1') }}</span>
          <span v-reveal="260" class="block text-accent">{{ t('home.hero.title2') }}</span>
        </h1>
        <p v-reveal="400" class="max-w-[540px] text-[19px] leading-relaxed text-txt-200">{{ t('home.hero.desc') }}</p>
        <div v-reveal="520" class="flex flex-wrap gap-3">
          <BaseButton to="/admission" size="lg" shine>{{ t('home.hero.btnAdmission') }}<Icon name="arrow-right" /></BaseButton>
          <BaseButton variant="outline" size="lg" aria-haspopup="dialog" class="group" @click="videoOpen = true">
            <span class="relative inline-flex h-7 w-7 items-center justify-center rounded-full bg-gold-500 text-ink-950">
              <span class="absolute inset-0 animate-ping rounded-full bg-gold-500/50 motion-reduce:hidden" aria-hidden="true" />
              <Icon name="play" :size="13" class="relative" />
            </span>
            {{ t('home.hero.btnVideo') }}
          </BaseButton>
        </div>
      </div>

      <div v-reveal:right="200" @pointermove="onMove" @pointerleave="onLeave">
        <div
          ref="frame"
          class="relative overflow-hidden rounded-card bg-ink-700 shadow-lift transition-transform duration-300 ease-out will-change-transform"
          :style="tiltStyle"
        >
          <div class="kenburns">
            <SmartImg
              :src="site.hero"
              :alt="t('home.hero.imgAlt')"
              width="800"
              height="600"
              sizes="sm:100vw lg:560px"
              preload
              class="block h-[280px] w-full object-cover transition-transform duration-500 ease-out sm:h-[360px] lg:h-[400px]"
              :style="imgStyle"
            />
          </div>
          <span class="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-ink-950/70 to-transparent" aria-hidden="true" />
        </div>
      </div>
    </div>
    <!-- Qabul paneli hero ostidan keyingi bo'limga chiqib turadi -->
    <div class="container-x relative z-10 -mb-28 pb-0 sm:-mb-24">
      <AdmissionWidget v-reveal="650" />
    </div>

    <Modal v-model="videoOpen" :title="t('home.hero.videoTitle')" wide>
      <div class="flex justify-center bg-ink-900">
        <iframe
          v-if="videoOpen"
          :src="`https://t.me/${site.videoPost}?embed=1&dark=1`"
          :title="t('home.hero.videoTitle')"
          class="h-[70vh] w-full max-w-[560px] border-0"
          loading="lazy"
          allow="autoplay; fullscreen"
          allowfullscreen
        />
      </div>
    </Modal>
  </section>
</template>
