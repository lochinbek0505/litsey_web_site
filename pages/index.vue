<script setup lang="ts">
const { t } = useI18n()
useSeoMeta({
  title: () => t('home.seoTitle'),
  ogTitle: () => t('site.fullName'),
  description: () => t('site.description'),
})
</script>

<template>
  <div>
    <HeroMain />
    <StatsRow />
    <AchievementsTicker />
    <NewsBlock />
    <StaffBlock />
    <CadetDay />
    <PrideCarousel />
    <PartnersStrip />
  </div>
</template>
