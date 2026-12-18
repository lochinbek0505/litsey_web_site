<script setup lang="ts">
const { t } = useI18n()
const { campaign, status, left, stepIndex, mounted, ratio, lastYear } = useAdmission()
const { locale } = useLocalized()
const localePath = useLocalePath()

const units = computed(() => [
  { k: 'd', v: left.value.d, label: t('aw.days') },
  { k: 'h', v: left.value.h, label: t('aw.hours') },
  { k: 'm', v: left.value.m, label: t('aw.minutes') },
  { k: 's', v: left.value.s, label: t('aw.seconds') },
])
const pad = (n: number) => String(n).padStart(2, '0')
const shortDate = (iso: string) => formatDate(iso, locale.value).replace(/,?\s*\d{4}$/, '')
</script>

<template>
  <aside class="relative rounded-2xl border border-ink-600 bg-ink-800 text-txt shadow-lift" :aria-label="t('aw.label')">
    <div class="relative grid gap-6 overflow-hidden rounded-2xl p-5 sm:p-6 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1.35fr)_auto] lg:items-center lg:gap-0 lg:divide-x lg:divide-ink-600 lg:p-0">

      <!-- 1. Holat va sanalar -->
      <div class="relative lg:px-7 lg:py-6">
        <div class="flex flex-wrap items-center gap-3">
          <p class="text-xs font-semibold uppercase tracking-[.16em] text-accent">{{ t('aw.kicker', { y: campaign.year }) }}</p>
          <span class="inline-flex items-center gap-2 rounded-chip border border-ink-500 px-2.5 py-1 text-[11.5px] font-semibold text-txt-100" role="status">
            <span class="relative flex h-2 w-2">
              <span class="absolute inline-flex h-full w-full animate-ping rounded-full opacity-70 motion-reduce:hidden" :class="status === 'open' ? 'bg-green-600' : 'bg-gold-500'" />
              <span class="relative inline-flex h-2 w-2 rounded-full" :class="status === 'open' ? 'bg-green-600' : 'bg-gold-500'" />
            </span>
            {{ t(`aw.status.${status}`) }}
          </span>
        </div>
        <p class="mt-2 font-serif text-[28px] leading-tight">{{ t('home.hero.cardDates') }}</p>
        <p class="mt-1 text-sm text-txt-300">{{ t('aw.sub') }}</p>
      </div>

      <!-- 2. Teskari sanoq -->
      <div class="lg:px-7 lg:py-6" aria-live="off">
        <p class="text-xs text-txt-300">{{ t(`aw.until.${status}`) }}</p>
        <div class="mt-2 grid grid-cols-4 gap-2">
          <div v-for="u in units" :key="u.k" class="min-w-[58px] rounded-[10px] border border-ink-600 bg-ink-900 px-1 py-2 text-center">
            <div class="relative h-8 overflow-hidden font-serif text-[26px] leading-8 tabular-nums">
              <Transition name="digit">
                <span :key="mounted ? u.v : '—'" class="absolute inset-0">{{ mounted ? (u.k === 'd' ? u.v : pad(u.v)) : '—' }}</span>
              </Transition>
            </div>
            <div class="mt-0.5 text-[10.5px] uppercase tracking-[.1em] text-txt-300">{{ u.label }}</div>
          </div>
        </div>
      </div>

      <!-- 3. Bosqichlar -->
      <div class="lg:px-7 lg:py-6">
        <ol class="relative grid grid-cols-4 gap-1" :aria-label="t('admission.stepsTitle')">
          <span class="absolute left-[12.5%] right-[12.5%] top-[17px] h-0.5 bg-ink-600" aria-hidden="true" />
          <span
            class="absolute left-[12.5%] top-[17px] h-0.5 w-3/4 origin-left bg-gold-500 transition-transform duration-1000"
            :style="{ transform: `scaleX(${mounted ? Math.max(0, stepIndex) / (campaign.steps.length - 1) : 0})` }"
            aria-hidden="true"
          />
          <li v-for="(s, i) in campaign.steps" :key="s.key" class="group relative flex flex-col items-center text-center" :aria-current="i === stepIndex ? 'step' : undefined">
            <span
              class="relative z-10 inline-flex h-9 w-9 items-center justify-center rounded-full border-2 transition-all duration-500 group-hover:scale-110"
              :class="
                mounted && i < stepIndex
                  ? 'border-gold-500 bg-gold-500 text-ink-950'
                  : mounted && i === stepIndex
                    ? 'aw-glow border-gold-500 bg-ink-800 text-accent'
                    : 'border-ink-500 bg-ink-800 text-txt-300'
              "
            >
              <Icon :name="mounted && i < stepIndex ? 'check' : s.icon" :size="15" />
            </span>
            <span class="mt-1.5 text-[12px] font-semibold leading-tight">{{ t(`aw.steps.${s.key}`) }}</span>
            <span class="text-[10.5px] text-txt-300">{{ shortDate(s.start) }}</span>
          </li>
        </ol>
        <dl class="mt-4 grid grid-cols-3 divide-x divide-ink-600 rounded-[10px] border border-ink-600 text-center">
          <div class="flex flex-col-reverse px-2 py-1.5">
            <dt class="text-[10.5px] text-txt-300">{{ t('aw.seats') }}</dt>
            <dd class="font-serif text-lg">{{ campaign.seats }}</dd>
          </div>
          <div class="flex flex-col-reverse px-2 py-1.5">
            <dt class="text-[10.5px] text-txt-300">{{ t('aw.competition', { y: lastYear.year }) }}</dt>
            <dd class="font-serif text-lg">{{ ratio }}<span class="text-sm text-txt-300"> : 1</span></dd>
          </div>
          <div class="flex flex-col-reverse px-2 py-1.5">
            <dt class="text-[10.5px] text-txt-300">{{ t('aw.freeLabel') }}</dt>
            <dd class="font-serif text-lg text-accent">{{ t('aw.free') }}</dd>
          </div>
        </dl>
      </div>

      <!-- 4. Harakat -->
      <div class="flex gap-2 lg:flex-col lg:px-6 lg:py-6">
        <NuxtLink :to="localePath('/documents/ariza')" class="btn-arrow btn-shine inline-flex h-11 flex-1 items-center lg:flex-none justify-center gap-2 whitespace-nowrap rounded-btn bg-gold-500 px-4 text-sm font-semibold text-ink-950 hover:bg-[#ffc81f]">
          {{ t('aw.application') }} <Icon name="arrow-right" :size="15" />
        </NuxtLink>
        <NuxtLink :to="localePath('/admission')" class="inline-flex h-11 items-center justify-center whitespace-nowrap rounded-btn border border-ink-400 px-4 text-sm font-semibold transition-colors hover:border-gold-500 hover:text-accent">
          {{ t('aw.more') }}
        </NuxtLink>
      </div>
    </div>
  </aside>
</template>

<style scoped>
.aw-glow { box-shadow: 0 0 0 4px rgb(242 183 5 / 0.18), 0 0 18px rgb(242 183 5 / 0.45); }
.digit-enter-active, .digit-leave-active { transition: transform 0.35s cubic-bezier(0.2, 0.7, 0.2, 1), opacity 0.35s; }
.digit-enter-from { transform: translateY(100%); opacity: 0; }
.digit-leave-to { transform: translateY(-100%); opacity: 0; }
</style>
