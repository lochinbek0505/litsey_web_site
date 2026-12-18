<script setup lang="ts">
import type { FeatureKind } from '~/composables/useNav'
defineProps<{ kind: FeatureKind }>()
const { t } = useI18n()
const { tx, lt, locale } = useLocalized()
const localePath = useLocalePath()
const { news, staff } = useContent()
const latest = computed(() => news.value.find((n) => n.img && !n.coverIsDoc) ?? news.value[0])
const leader = computed(() => staff.value[0])
const eduPhoto = computed(() => news.value.find((n) => n.cat === 'edu' && n.thumb && !n.coverIsDoc))
const { status, left, mounted } = useAdmission()
</script>

<template>
  <!-- Litsey -->
  <div v-if="kind === 'about'" class="relative flex h-full flex-col justify-between overflow-hidden rounded-[14px] bg-ink-700 p-6 text-txt">
    <span class="relative inline-flex h-16 w-16 overflow-hidden rounded-full bg-white"><NuxtImg src="/logo.jpg" alt="" width="64" height="64" class="h-full w-full object-cover" /></span>
    <div class="relative mt-6">
      <p class="kicker">{{ t('home.hero.kicker') }}</p>
      <p class="mt-2 font-serif text-2xl leading-tight">{{ t('site.fullName') }}</p>
      <div class="mt-4 flex gap-6">
        <p v-for="s in stats.slice(0, 2)" :key="s.key"><span class="block font-serif text-2xl text-accent">{{ formatNumber(s.value, locale) }}{{ s.suffix }}</span><span class="text-xs text-txt-300">{{ lt(s.label) || t(`home.stats.${s.key}`) }}</span></p>
      </div>
    </div>
  </div>

  <!-- Ta'lim -->
  <NuxtLink v-else-if="kind === 'education' && eduPhoto" :to="localePath('/education')" class="zoom scope-dark group relative block h-full min-h-[220px] overflow-hidden rounded-[14px]">
    <SmartImg :src="eduPhoto.thumb!" alt="" width="600" height="400" class="absolute inset-0 h-full w-full object-cover" />
    <span class="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/50 to-transparent" aria-hidden="true" />
    <span class="absolute inset-x-0 bottom-0 p-5 text-txt">
      <span class="kicker">{{ t('nav.education') }}</span>
      <span class="mt-1 block font-serif text-xl leading-snug">{{ t('education.title') }}</span>
      <span class="btn-arrow mt-2 inline-flex items-center gap-1 text-sm font-semibold text-accent">{{ t('common.more') }} <Icon name="arrow-right" :size="14" /></span>
    </span>
  </NuxtLink>

  <!-- Qabul -->
  <div v-else-if="kind === 'admission'" class="flex h-full flex-col justify-between rounded-[14px] bg-ink-700 p-6 text-txt">
    <div>
      <p class="kicker">{{ t('aw.kicker', { y: admission.campaign.year }) }}</p>
      <p class="mt-2 font-serif text-2xl">{{ t('home.hero.cardDates') }}</p>
      <p class="mt-1 text-sm text-txt-300">{{ t(`aw.status.${status}`) }}</p>
    </div>
    <p class="mt-4 font-serif text-4xl text-accent">
      {{ mounted ? left.d : '—' }} <span class="font-sans text-sm text-txt-300">{{ t('aw.days') }}</span>
    </p>
    <BaseButton to="/documents/ariza" size="sm" shine class="mt-4 self-start">{{ t('aw.application') }}<Icon name="arrow-right" :size="15" /></BaseButton>
  </div>

  <!-- Xodimlar -->
  <NuxtLink v-else-if="kind === 'staff' && leader" :to="localePath('/staff')" class="group flex h-full gap-4 rounded-[14px] border border-ink-600 p-4 transition-colors hover:border-gold-500">
    <div class="h-[150px] w-[112px] shrink-0 overflow-hidden rounded-[10px]">
      <StaffPortrait :name="leader.name" :src="leader.img" />
    </div>
    <div class="flex flex-col justify-center">
      <span class="kicker">{{ t('staff.depts.Rahbariyat') }}</span>
      <span class="mt-1 font-serif text-lg leading-tight text-txt">{{ tx(leader.name) }}</span>
      <span class="text-sm text-txt-300">{{ lt(leader.role) }}</span>
      <span class="btn-arrow mt-3 inline-flex items-center gap-1 text-sm font-semibold text-accent">{{ t('staff.all') }} <Icon name="arrow-right" :size="14" /></span>
    </div>
  </NuxtLink>

  <!-- Yangiliklar -->
  <NuxtLink v-else-if="kind === 'news' && latest" :to="localePath(`/news/${latest.slug}`)" class="zoom scope-dark group relative block h-full min-h-[220px] overflow-hidden rounded-[14px]">
    <div class="absolute inset-0"><NewsCover :src="latest.thumb" :alt="tx(latest.title)" :cat="latest.cat" /></div>
    <span class="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/60 to-transparent" aria-hidden="true" />
    <span class="absolute inset-x-0 bottom-0 p-5 text-txt">
      <span class="text-xs font-semibold text-accent">{{ t(`news.cats.${latest.cat}`) }} · {{ formatDate(latest.date, locale) }}</span>
      <span class="mt-1 line-clamp-3 block font-serif text-lg leading-snug">{{ tx(latest.title) }}</span>
    </span>
  </NuxtLink>
</template>
