<script setup lang="ts">
const { t } = useI18n()
const localePath = useLocalePath()
const { capture } = useTypoReport()
const year = 2026
</script>

<template>
  <footer class="scope-dark border-t border-ink-600 bg-ink-950 text-[15px] text-txt-300">
    <div class="container-x grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.2fr_1fr]">
      <div>
        <NuxtLink :to="localePath('/')" class="flex items-center gap-3">
          <span class="inline-flex h-16 w-16 shrink-0 overflow-hidden rounded-full bg-white">
            <NuxtImg src="/logo.jpg" alt="" width="64" height="64" loading="lazy" class="h-full w-full object-cover" />
          </span>
          <span class="leading-tight">
            <span class="block text-[11px] font-semibold uppercase tracking-[.16em] text-accent">{{ t('site.ministry') }}</span>
            <span class="block font-serif text-lg text-txt">{{ t('site.name') }}</span>
          </span>
        </NuxtLink>
        <p class="mt-5 max-w-sm text-sm leading-relaxed">{{ t('footer.about') }}</p>
        <p class="mt-4 flex gap-2 text-sm"><Icon name="pin" :size="16" class="mt-0.5 text-accent" />{{ t('site.address') }}</p>
      </div>

      <nav :aria-labelledby="'f-sections'">
        <h2 id="f-sections" class="mb-4 font-sans text-[15px] font-semibold text-accent">{{ t('footer.sections') }}</h2>
        <ul class="grid grid-cols-2 gap-x-6 gap-y-2.5 sm:grid-cols-1">
          <li v-for="item in [...MAIN_NAV, ...EXTRA_NAV]" :key="item.key">
            <NuxtLink :to="localePath(item.to)" class="hover:text-accent">{{ t(`nav.${item.key}`) }}</NuxtLink>
          </li>
        </ul>
      </nav>

      <div>
        <h2 class="mb-4 font-sans text-[15px] font-semibold text-accent">{{ t('footer.contact') }}</h2>
        <ul class="space-y-3">
          <li>
            <a :href="site.phoneHref" class="flex items-center gap-3 hover:text-accent"><Icon name="phone" :size="16" class="text-accent" />{{ site.phone }}</a>
          </li>
          <li>
            <a :href="`mailto:${site.email}`" class="flex items-center gap-3 break-all hover:text-accent"><Icon name="mail" :size="16" class="text-accent" />{{ site.email }}</a>
          </li>
          <li class="flex items-center gap-3"><Icon name="clock" :size="16" class="text-accent" />{{ t('site.hours') }}</li>
        </ul>
      </div>

      <div>
        <h2 class="mb-4 font-sans text-[15px] font-semibold text-accent">{{ t('footer.social') }}</h2>
        <ul class="space-y-3">
          <li>
            <a :href="site.telegram" target="_blank" rel="noopener noreferrer" class="group flex items-center gap-3 hover:text-accent">
              <span class="inline-flex h-9 w-9 items-center justify-center rounded-full bg-ink-700 text-accent transition-transform group-hover:-translate-y-0.5"><Icon name="telegram" :size="18" /></span>
              {{ t('footer.telegram') }}
            </a>
          </li>
          <li>
            <a :href="site.ministry" target="_blank" rel="noopener noreferrer" class="group flex items-center gap-3 hover:text-accent">
              <span class="inline-flex h-9 w-9 items-center justify-center rounded-full bg-ink-700 text-accent transition-transform group-hover:-translate-y-0.5"><Icon name="shield" :size="18" /></span>
              {{ t('footer.ministrySite') }}
            </a>
          </li>
        </ul>
      </div>
    </div>
    <div class="border-t border-ink-600">
      <div class="container-x flex flex-col gap-3 py-5 text-[13px] sm:flex-row sm:items-center sm:justify-between">
        <p>© {{ year }} {{ t('site.fullName') }}. {{ t('footer.rights') }}</p>
        <div class="flex flex-wrap items-center gap-x-5 gap-y-2">
          <NuxtLink :to="localePath('/sitemap')" class="hover:text-accent">{{ t('footer.sitemap') }}</NuxtLink>
          <button type="button" class="text-left hover:text-accent" @mousedown.prevent @click="capture">
            <kbd class="font-sans">{{ t('footer.typoHint') }}</kbd>
          </button>
        </div>
      </div>
    </div>
  </footer>
</template>
