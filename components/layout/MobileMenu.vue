<script setup lang="ts">
const { t } = useI18n()
const localePath = useLocalePath()
const route = useRoute()
const { mobileOpen, isActive, linkTo } = useNav()
const panel = ref<HTMLElement | null>(null)
const expanded = ref<string | null>(null)

watch(() => route.fullPath, () => (mobileOpen.value = false))
watch(mobileOpen, async (v) => {
  if (import.meta.server) return
  document.documentElement.style.overflow = v ? 'hidden' : ''
  if (v) {
    expanded.value = MENU.find((m) => m.cols && isActive(m.to))?.key ?? null
    await nextTick()
    panel.value?.querySelector<HTMLElement>('button')?.focus()
  }
})
function onKey(e: KeyboardEvent) {
  if (e.key === 'Escape') mobileOpen.value = false
  if (e.key !== 'Tab' || !panel.value) return
  const f = Array.from(panel.value.querySelectorAll<HTMLElement>('a[href],button'))
  const first = f[0]
  const last = f[f.length - 1]
  if (e.shiftKey && document.activeElement === first) {
    e.preventDefault()
    last?.focus()
  } else if (!e.shiftKey && document.activeElement === last) {
    e.preventDefault()
    first?.focus()
  }
}
</script>

<template>
  <Teleport to="body">
    <Transition name="fade">
      <div v-if="mobileOpen" class="fixed inset-0 z-[70] bg-ink-950/80 lg:hidden" aria-hidden="true" @click="mobileOpen = false" />
    </Transition>
    <Transition name="slide">
      <div
        v-if="mobileOpen"
        id="mobile-menu"
        ref="panel"
        role="dialog"
        aria-modal="true"
        :aria-label="t('nav.menu')"
        class="fixed inset-y-0 right-0 z-[75] flex w-[88%] max-w-sm flex-col overflow-y-auto border-l border-ink-600 bg-ink-800 lg:hidden"
        @keydown="onKey"
      >
        <div class="flex items-center justify-between border-b border-ink-600 px-5 py-4">
          <span class="font-serif text-xl text-txt">{{ t('nav.menu') }}</span>
          <button type="button" class="inline-flex h-11 w-11 items-center justify-center rounded-btn border border-ink-500 text-txt hover:border-gold-500" :aria-label="t('nav.closeMenu')" @click="mobileOpen = false">
            <Icon name="close" :size="22" />
          </button>
        </div>

        <nav :aria-label="t('nav.main')" class="flex-1 px-5 py-3">
          <ul class="divide-y divide-ink-600">
            <li>
              <NuxtLink :to="localePath('/')" class="flex items-center justify-between py-3.5 text-lg font-medium" :class="route.path === localePath('/') ? 'text-accent' : 'text-txt-100'">
                {{ t('nav.home') }}
              </NuxtLink>
            </li>
            <li v-for="item in MENU" :key="item.key">
              <template v-if="item.cols">
                <button
                  type="button"
                  class="flex w-full items-center justify-between py-3.5 text-left text-lg font-medium"
                  :class="isActive(item.to) ? 'text-accent' : 'text-txt-100'"
                  :aria-expanded="expanded === item.key"
                  :aria-controls="`m-${item.key}`"
                  @click="expanded = expanded === item.key ? null : item.key"
                >
                  {{ t(`nav.${item.key}`) }}
                  <Icon name="chevron-down" :size="20" class="text-txt-300 transition-transform duration-300" :class="expanded === item.key ? 'rotate-180' : ''" />
                </button>
                <div
                  :id="`m-${item.key}`"
                  class="grid transition-[grid-template-rows] duration-300 ease-out"
                  :class="expanded === item.key ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'"
                >
                  <div class="overflow-hidden">
                    <div class="mb-3 space-y-4 rounded-card bg-ink-900 p-4" :inert="expanded !== item.key || undefined">
                      <div v-for="(col, ci) in item.cols" :key="ci">
                        <p class="kicker mb-1.5 !text-[11px]">{{ t(col.title) }}</p>
                        <ul>
                          <li v-for="l in col.links" :key="l.to">
                            <a v-if="l.external" :href="l.to" target="_blank" rel="noopener noreferrer" class="block py-2 text-[15px] text-txt-200 hover:text-accent">{{ t(l.label) }}</a>
                            <NuxtLink v-else :to="linkTo(l.to)" class="block py-2 text-[15px] text-txt-200 hover:text-accent">{{ t(l.label) }}</NuxtLink>
                          </li>
                        </ul>
                      </div>
                      <NuxtLink :to="localePath(item.to)" class="btn-arrow inline-flex items-center gap-1.5 text-sm font-semibold text-accent">
                        {{ t('menu.goto', { s: t(`nav.${item.key}`) }) }} <Icon name="arrow-right" :size="15" />
                      </NuxtLink>
                    </div>
                  </div>
                </div>
              </template>
              <NuxtLink v-else :to="localePath(item.to)" class="flex items-center justify-between py-3.5 text-lg font-medium" :class="isActive(item.to) ? 'text-accent' : 'text-txt-100'">
                {{ t(`nav.${item.key}`) }}
              </NuxtLink>
            </li>
          </ul>
        </nav>

        <div class="space-y-5 border-t border-ink-600 px-5 py-6">
          <BaseButton to="/documents/ariza" block size="lg">{{ t('nav.apply') }}</BaseButton>
          <ul class="flex flex-wrap gap-2">
            <li v-for="a in AUDIENCE" :key="a.key">
              <NuxtLink :to="linkTo(a.to)" class="inline-flex rounded-chip border border-ink-500 px-3 py-1.5 text-sm text-txt-200 hover:border-gold-500">{{ t(`audience.${a.key}`) }}</NuxtLink>
            </li>
          </ul>
          <a :href="site.phoneHref" class="flex items-center gap-3 text-txt-200"><Icon name="phone" class="text-accent" />{{ site.phone }}</a>
          <div class="flex items-center justify-between">
            <LangSwitch size="md" />
            <ThemeToggle />
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>
