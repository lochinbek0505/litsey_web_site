<script setup lang="ts">
const { t } = useI18n()
const localePath = useLocalePath()
const { panelOpen, inc, dec, canInc, canDec } = useA11y()
const { linkTo } = useNav()
</script>

<template>
  <div class="scope-dark bg-ink-950 text-[13px] text-txt-300">
    <div class="container-x flex h-10 items-center justify-between gap-4">
      <nav :aria-label="t('audience.label')" class="min-w-0">
        <ul class="flex items-center gap-1">
          <li v-for="(a, i) in AUDIENCE" :key="a.key" class="flex items-center" :class="i > 0 ? 'hidden md:flex' : ''">
            <span v-if="i > 0" class="mx-2 h-3 w-px bg-ink-500" aria-hidden="true" />
            <NuxtLink :to="linkTo(a.to)" class="whitespace-nowrap font-medium text-txt-200 transition-colors hover:text-accent">{{ t(`audience.${a.key}`) }}</NuxtLink>
          </li>
        </ul>
      </nav>
      <div class="flex shrink-0 items-center gap-3 sm:gap-4">
        <a :href="site.phoneHref" class="hidden items-center gap-2 hover:text-accent xl:flex">
          <Icon name="phone" :size="14" class="text-accent" />
          <span>{{ t('topbar.hotline') }}:</span>
          <span class="font-semibold text-txt-100">{{ site.phone }}</span>
        </a>
        <button
          type="button"
          class="flex items-center gap-2 rounded px-1 font-medium text-txt-200 hover:text-accent"
          :aria-expanded="panelOpen"
          aria-controls="a11y-panel"
          @click="panelOpen = !panelOpen"
        >
          <Icon name="eye" :size="16" />
          <span class="hidden lg:inline">{{ t('a11y.mode') }}</span>
          <span class="sr-only lg:hidden">{{ t('a11y.mode') }}</span>
        </button>
        <div class="hidden items-center gap-1 sm:flex">
          <button type="button" class="h-7 w-8 rounded border border-ink-600 font-semibold hover:border-gold-500 hover:text-accent disabled:opacity-40" :disabled="!canDec" :aria-label="t('a11y.fontDec')" @click="dec">A−</button>
          <button type="button" class="h-7 w-8 rounded border border-ink-600 font-semibold hover:border-gold-500 hover:text-accent disabled:opacity-40" :disabled="!canInc" :aria-label="t('a11y.fontInc')" @click="inc">A+</button>
        </div>
        <ThemeToggle />
        <LangSwitch class="hidden sm:flex" />
        <NuxtLink :to="localePath('/sitemap')" class="sr-only">{{ t('footer.sitemap') }}</NuxtLink>
      </div>
    </div>
  </div>
</template>
