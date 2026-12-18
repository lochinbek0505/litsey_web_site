<script setup lang="ts">
import { onClickOutside } from '@vueuse/core'
const { t } = useI18n()
const localePath = useLocalePath()
const route = useRoute()
const { mobileOpen, searchOpen, isActive, linkTo } = useNav()
const { y } = useWindowScroll()
// Gisterezis: chegarada miltillamasligi uchun
const compact = ref(false)
watch(y, (v) => {
  if (!compact.value && v > 160) compact.value = true
  else if (compact.value && v < 40) compact.value = false
})

// ---- Mega-menyu holati ----
const open = ref<string | null>(null)
const header = ref<HTMLElement | null>(null)
let tOpen: ReturnType<typeof setTimeout> | undefined
let tClose: ReturnType<typeof setTimeout> | undefined

function hoverOpen(key: string | null) {
  clearTimeout(tClose)
  clearTimeout(tOpen)
  tOpen = setTimeout(() => (open.value = key), open.value ? 0 : 90)
}
function hoverClose() {
  clearTimeout(tOpen)
  tClose = setTimeout(() => (open.value = null), 180)
}
function toggle(key: string) {
  clearTimeout(tOpen)
  open.value = open.value === key ? null : key
}
function close(focusTrigger = false) {
  const k = open.value
  open.value = null
  if (focusTrigger && k) document.getElementById(`mega-btn-${k}`)?.focus()
}
async function openAndFocus(key: string) {
  open.value = key
  await nextTick()
  document.querySelector<HTMLElement>(`#mega-${key} a`)?.focus()
}
function onKey(e: KeyboardEvent) {
  if (e.key === 'Escape' && open.value) close(true)
}
watch(() => route.fullPath, () => close())
onClickOutside(header, () => close())
const current = computed(() => MENU.find((m) => m.key === open.value))
</script>

<template>
  <header ref="header" class="sticky top-0 z-50" @keydown="onKey" @mouseleave="hoverClose">
    <!-- Brend qatori -->
    <div
      class="border-b border-ink-600 bg-ink-800 transition-[max-height,opacity] duration-300 lg:border-b-0 lg:overflow-hidden"
      :class="compact ? 'lg:max-h-0 lg:opacity-0' : 'lg:max-h-[120px] lg:opacity-100'"
    >
      <div class="container-x flex h-[72px] items-center justify-between gap-6 lg:h-[96px]">
        <NuxtLink :to="localePath('/')" class="flex min-w-0 items-center gap-3" :aria-label="t('site.fullName')">
          <span class="relative inline-flex h-12 w-12 shrink-0 overflow-hidden rounded-full bg-white transition-transform duration-500 hover:rotate-[8deg] lg:h-[68px] lg:w-[68px]">
            <NuxtImg src="/logo.jpg" alt="" width="68" height="68" class="h-full w-full object-cover" />
          </span>
          <span class="min-w-0 leading-tight">
            <span class="block truncate text-[10.5px] font-semibold uppercase tracking-[.16em] text-accent sm:text-[12px]">{{ t('site.ministry') }}</span>
            <span class="block font-serif text-[16px] leading-tight text-txt sm:truncate sm:text-[20px] lg:text-[23px]">{{ t('site.name') }}</span>
          </span>
        </NuxtLink>

        <div class="hidden items-center gap-7 lg:flex">
          <a :href="site.phoneHref" class="group flex items-center gap-3">
            <span class="inline-flex h-10 w-10 items-center justify-center rounded-full border border-ink-500 text-accent transition-colors group-hover:border-gold-500"><Icon name="phone" :size="17" /></span>
            <span class="leading-tight"><span class="block text-xs text-txt-300">{{ t('topbar.hotline') }}</span><span class="font-semibold text-txt">{{ site.phone }}</span></span>
          </a>
          <a :href="`mailto:${site.email}`" class="group hidden items-center gap-3 xl:flex">
            <span class="inline-flex h-10 w-10 items-center justify-center rounded-full border border-ink-500 text-accent transition-colors group-hover:border-gold-500"><Icon name="mail" :size="17" /></span>
            <span class="leading-tight"><span class="block text-xs text-txt-300">{{ t('topbar.email') }}</span><span class="font-semibold text-txt">{{ site.email }}</span></span>
          </a>
          <BaseButton to="/documents/ariza" shine>{{ t('nav.apply') }}</BaseButton>
        </div>

        <div class="flex items-center gap-2 lg:hidden">
          <button type="button" class="inline-flex h-11 w-11 items-center justify-center rounded-btn border border-ink-500 text-txt hover:border-gold-500" :aria-label="t('search.open')" @click="searchOpen = true">
            <Icon name="search" :size="20" />
          </button>
          <button
            type="button"
            class="inline-flex h-11 w-11 items-center justify-center rounded-btn border border-ink-500 text-txt hover:border-gold-500"
            :aria-label="t('nav.openMenu')"
            :aria-expanded="mobileOpen"
            aria-controls="mobile-menu"
            @click="mobileOpen = true"
          >
            <Icon name="menu" :size="22" />
          </button>
        </div>
      </div>
    </div>

    <!-- Navigatsiya paneli (desktop) -->
    <div class="relative hidden border-y border-ink-600 bg-ink-800/95 backdrop-blur lg:block" :class="compact ? 'shadow-[0_12px_30px_-12px_rgb(var(--shadow)/.6)]' : ''">
      <div class="container-x flex h-14 items-center gap-2">
        <NuxtLink
          :to="localePath('/')"
          class="mr-2 inline-flex shrink-0 overflow-hidden rounded-full bg-white transition-all duration-300"
          :class="compact ? 'h-9 w-9 opacity-100' : 'h-0 w-0 opacity-0'"
          :aria-label="t('nav.home')"
          :tabindex="compact ? 0 : -1"
        >
          <NuxtImg src="/logo.jpg" alt="" width="36" height="36" class="h-full w-full object-cover" />
        </NuxtLink>

        <nav :aria-label="t('nav.main')" class="flex-1">
          <ul class="flex items-center">
            <li v-for="item in MENU" :key="item.key" @mouseenter="item.cols ? hoverOpen(item.key) : hoverOpen(null)">
              <button
                v-if="item.cols"
                :id="`mega-btn-${item.key}`"
                type="button"
                class="relative flex h-14 items-center gap-1.5 px-3.5 text-[15px] font-medium transition-colors xl:px-4"
                :class="open === item.key || isActive(item.to) ? 'text-txt' : 'text-txt-200 hover:text-txt'"
                :aria-expanded="open === item.key"
                :aria-controls="`mega-${item.key}`"
                @click="toggle(item.key)"
                @keydown.down.prevent="openAndFocus(item.key)"
              >
                {{ t(`nav.${item.key}`) }}
                <Icon name="chevron-down" :size="15" class="text-txt-300 transition-transform duration-300" :class="open === item.key ? 'rotate-180 text-accent' : ''" />
                <span
                  class="absolute inset-x-3 bottom-0 h-[3px] origin-left rounded-t bg-gold-500 transition-transform duration-300"
                  :class="open === item.key || isActive(item.to) ? 'scale-x-100' : 'scale-x-0'"
                  aria-hidden="true"
                />
              </button>
              <NuxtLink
                v-else
                :to="localePath(item.to)"
                class="relative flex h-14 items-center px-3.5 text-[15px] font-medium transition-colors xl:px-4"
                :class="isActive(item.to) ? 'text-txt' : 'text-txt-200 hover:text-txt'"
                :aria-current="isActive(item.to) ? 'page' : undefined"
              >
                {{ t(`nav.${item.key}`) }}
                <span class="absolute inset-x-3 bottom-0 h-[3px] origin-left rounded-t bg-gold-500 transition-transform duration-300" :class="isActive(item.to) ? 'scale-x-100' : 'scale-x-0'" aria-hidden="true" />
              </NuxtLink>
            </li>
          </ul>
        </nav>

        <button
          type="button"
          class="group inline-flex h-9 items-center gap-2 rounded-btn border border-ink-500 pl-3 pr-2 text-sm text-txt-300 transition-colors hover:border-gold-500 hover:text-txt"
          :aria-label="t('search.open')"
          @click="searchOpen = true"
        >
          <Icon name="search" :size="16" />
          <span class="hidden xl:inline">{{ t('search.short') }}</span>
          <kbd class="rounded border border-ink-500 px-1.5 text-[11px] font-sans">Ctrl K</kbd>
        </button>
        <BaseButton v-if="compact" to="/documents/ariza" size="sm" class="ml-2">{{ t('nav.apply') }}</BaseButton>
      </div>

      <!-- Mega panel -->
      <Transition name="mega">
        <div
          v-if="current?.cols"
          :id="`mega-${current.key}`"
          :key="current.key"
          class="absolute inset-x-0 top-full border-t border-ink-600 bg-ink-800 shadow-[0_30px_60px_-20px_rgb(var(--shadow)/.6)]"
          @mouseenter="hoverOpen(current.key)"
        >
          <div class="container-x grid gap-10 py-8" :class="current.cols.length > 1 ? 'grid-cols-[1fr_1fr_1.1fr]' : 'grid-cols-[1fr_1.2fr_1fr]'">
            <div v-for="(col, ci) in current.cols" :key="ci" class="mega-col" :style="{ '--i': ci }">
              <p class="kicker mb-4">{{ t(col.title) }}</p>
              <ul class="space-y-1">
                <li v-for="l in col.links" :key="l.to">
                  <a
                    v-if="l.external"
                    :href="l.to"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="group flex items-center justify-between gap-3 rounded-btn px-3 py-2.5 text-[15px] text-txt-100 transition-colors hover:bg-ink-700 hover:text-accent"
                  >
                    {{ t(l.label) }} <Icon name="external" :size="14" class="text-txt-300" />
                  </a>
                  <NuxtLink
                    v-else
                    :to="linkTo(l.to)"
                    class="group flex items-center justify-between gap-3 rounded-btn px-3 py-2.5 text-[15px] text-txt-100 transition-colors hover:bg-ink-700 hover:text-accent"
                  >
                    {{ t(l.label) }}
                    <Icon name="chevron-right" :size="15" class="-translate-x-1 text-accent opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100" />
                  </NuxtLink>
                </li>
              </ul>
              <NuxtLink v-if="ci === 0" :to="localePath(current.to)" class="btn-arrow mt-4 inline-flex items-center gap-1.5 px-3 text-sm font-semibold text-accent">
                {{ t('menu.goto', { s: t(`nav.${current.key}`) }) }} <Icon name="arrow-right" :size="15" />
              </NuxtLink>
            </div>
            <div v-if="current.cols.length === 1" />
            <div class="mega-col" :style="{ '--i': 2 }">
              <MegaFeature v-if="current.feature" :kind="current.feature" />
            </div>
          </div>
        </div>
      </Transition>
    </div>

  </header>
</template>

<style scoped>
.mega-enter-active { transition: opacity 0.25s ease, transform 0.25s ease; }
.mega-leave-active { transition: opacity 0.15s ease; }
.mega-enter-from { opacity: 0; transform: translateY(-8px); }
.mega-leave-to { opacity: 0; }
.mega-enter-active .mega-col { animation: col-in 0.45s cubic-bezier(0.2, 0.7, 0.2, 1) both; animation-delay: calc(var(--i) * 60ms + 60ms); }
@keyframes col-in { from { opacity: 0; transform: translateY(10px); } }
</style>
