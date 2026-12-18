<script setup lang="ts">
const { t } = useI18n()
useSeoMeta({ title: () => t('staff.title'), ogTitle: () => t('staff.title'), description: () => t('staff.seoDesc') })
</script>

<template>
  <div>
    <PageHero :kicker="t('staff.kicker')" :title="t('staff.title')" :lead="t('staff.seoDesc')" :crumb="t('nav.staff')" />
    <StaffBlock with-search as-page />
  </div>
</template>
