<script setup lang="ts">
const { t } = useI18n()
const { theme, toggle } = useTheme()
</script>

<template>
  <button
    type="button"
    role="switch"
    :aria-checked="theme === 'light'"
    :aria-label="t('theme.toggle')"
    :title="theme === 'light' ? t('theme.dark') : t('theme.light')"
    class="relative inline-flex h-7 w-[52px] shrink-0 items-center rounded-chip border border-ink-500 bg-ink-800 transition-colors hover:border-gold-500"
    @click="toggle"
  >
    <span
      class="absolute left-0.5 top-0.5 inline-flex h-[22px] w-[22px] items-center justify-center rounded-full bg-gold-500 text-ink-950 shadow transition-transform duration-300"
      :class="theme === 'light' ? 'translate-x-6' : 'translate-x-0'"
    >
      <Icon :name="theme === 'light' ? 'sun' : 'moon'" :size="13" />
    </span>
  </button>
</template>
