<script setup lang="ts">
const { t } = useI18n()
const { load } = useA11y()
const { listen } = useTypoReport()
const { init: initTheme } = useTheme()
listen()
onMounted(() => {
  load()
  initTheme()
})
</script>

<template>
  <div class="flex min-h-screen flex-col">
    <a href="#main" class="sr-only z-[100] rounded-btn bg-gold-500 px-4 py-2 font-semibold text-ink-950 focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
      {{ t('a11y.skip') }}
    </a>
    <TopBar />
    <A11yPanel />
    <AppHeader />
    <MobileMenu />
    <main id="main" tabindex="-1" class="flex-1 outline-none">
      <slot />
    </main>
    <AppFooter />
    <TypoModal />
    <BackToTop />
    <SearchOverlay />
    <LiveToasts />
  </div>
</template>
