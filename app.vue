<script setup lang="ts">
const { t, locale } = useI18n()
const head = useLocaleHead()
const config = useRuntimeConfig()
const route = useRoute()

useHead({
  htmlAttrs: { lang: () => head.value.htmlAttrs?.lang ?? 'uz' },
  script: [{ innerHTML: THEME_BOOT_SCRIPT, tagPosition: 'head', tagPriority: 'critical' }],
  link: () => [...(head.value.link ?? [])],
  meta: () => [...(head.value.meta ?? [])],
  titleTemplate: (title) => (title ? `${title} — ${t('site.fullName')}` : t('site.fullName')),
})
useSeoMeta({
  description: () => t('site.description'),
  ogSiteName: () => t('site.fullName'),
  ogType: 'website',
  ogImage: () => `${config.public.siteUrl}/og.jpg`,
  ogUrl: () => `${config.public.siteUrl}${route.path}`,
  ogLocale: () => ({ uz: 'uz_UZ', oz: 'uz_UZ', ru: 'ru_RU', en: 'en_US' })[locale.value],
  twitterCard: 'summary_large_image',
})
</script>

<template>
  <NuxtLayout>
    <NuxtLoadingIndicator color="#F2B705" :height="3" />
    <NuxtPage />
  </NuxtLayout>
</template>
