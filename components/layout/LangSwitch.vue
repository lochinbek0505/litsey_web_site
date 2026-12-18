<script setup lang="ts">
withDefaults(defineProps<{ size?: 'sm' | 'md' }>(), { size: 'sm' })
const { locale, locales, t } = useI18n()
const switchLocalePath = useSwitchLocalePath()
</script>

<template>
  <ul class="flex items-center" :aria-label="t('a11y.language')">
    <li v-for="(l, i) in locales" :key="l.code" class="flex items-center">
      <span v-if="i > 0" class="px-1 text-txt-400" aria-hidden="true">·</span>
      <NuxtLink
        :to="switchLocalePath(l.code)"
        :lang="l.language"
        :aria-current="locale === l.code ? 'true' : undefined"
        class="rounded px-1 font-semibold transition-colors"
        :class="[locale === l.code ? 'text-accent' : 'text-txt-300 hover:text-txt', size === 'md' ? 'text-base' : '']"
      >
        {{ l.name }}
      </NuxtLink>
    </li>
  </ul>
</template>
