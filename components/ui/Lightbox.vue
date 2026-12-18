<script setup lang="ts">
export interface LightboxImage {
  src: string
  alt: string
  w?: number
  h?: number
  caption?: string
  link?: string
}
const props = defineProps<{ images: LightboxImage[] }>()
const index = defineModel<number | null>({ default: null })
const { t } = useI18n()
const localePath = useLocalePath()
const root = ref<HTMLElement | null>(null)
let lastFocus: HTMLElement | null = null

const current = computed(() => (index.value == null ? null : props.images[index.value]))
const open = computed(() => current.value != null)

function close() {
  index.value = null
}
function go(d: number) {
  if (index.value == null) return
  const n = props.images.length
  index.value = (index.value + d + n) % n
}
function onKey(e: KeyboardEvent) {
  if (!open.value) return
  if (e.key === 'Escape') close()
  else if (e.key === 'ArrowRight') go(1)
  else if (e.key === 'ArrowLeft') go(-1)
}

// swipe
let x0: number | null = null
const onTouchStart = (e: TouchEvent) => (x0 = e.touches[0]?.clientX ?? null)
const onTouchEnd = (e: TouchEvent) => {
  if (x0 == null) return
  const dx = (e.changedTouches[0]?.clientX ?? x0) - x0
  if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1)
  x0 = null
}

watch(open, async (v) => {
  if (import.meta.server) return
  document.documentElement.style.overflow = v ? 'hidden' : ''
  if (v) {
    lastFocus = document.activeElement as HTMLElement
    await nextTick()
    root.value?.focus()
  } else lastFocus?.focus()
})
onMounted(() => window.addEventListener('keydown', onKey))
onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKey)
  document.documentElement.style.overflow = ''
})
</script>

<template>
  <Teleport to="body">
    <Transition name="fade">
      <div
        v-if="current"
        ref="root"
        role="dialog"
        aria-modal="true"
        :aria-label="current.alt"
        tabindex="-1"
        class="scope-dark fixed inset-0 z-[90] flex flex-col bg-ink-950/95 text-txt outline-none"
        @touchstart.passive="onTouchStart"
        @touchend="onTouchEnd"
      >
        <div class="flex items-center justify-between gap-4 px-4 py-3 text-sm text-txt-200 sm:px-6">
          <span aria-live="polite">{{ t('gallery.counter', { i: (index ?? 0) + 1, n: images.length }) }}</span>
          <button type="button" class="inline-flex h-11 w-11 items-center justify-center rounded-full bg-ink-800 hover:text-accent" :aria-label="t('gallery.close')" @click="close">
            <Icon name="close" :size="22" />
          </button>
        </div>
        <div class="relative flex min-h-0 flex-1 items-center justify-center px-2 sm:px-20" @click.self="close">
          <button
            v-if="images.length > 1"
            type="button"
            class="absolute left-2 top-1/2 z-10 inline-flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-ink-800/90 text-txt hover:bg-gold-500 hover:text-ink-950 sm:left-5"
            :aria-label="t('gallery.prev')"
            @click="go(-1)"
          >
            <Icon name="arrow-left" :size="22" />
          </button>
          <img :key="current.src" :src="current.src" :alt="current.alt" :width="current.w" :height="current.h" class="max-h-full max-w-full rounded-lg object-contain">
          <button
            v-if="images.length > 1"
            type="button"
            class="absolute right-2 top-1/2 z-10 inline-flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-ink-800/90 text-txt hover:bg-gold-500 hover:text-ink-950 sm:right-5"
            :aria-label="t('gallery.next')"
            @click="go(1)"
          >
            <Icon name="arrow-right" :size="22" />
          </button>
        </div>
        <div class="flex min-h-[64px] flex-wrap items-center justify-center gap-x-5 gap-y-2 px-4 py-4 text-center text-sm text-txt-200">
          <p v-if="current.caption" class="line-clamp-2 max-w-3xl">{{ current.caption }}</p>
          <NuxtLink v-if="current.link" :to="localePath(current.link)" class="inline-flex items-center gap-1 font-semibold text-accent hover:underline" @click="close">
            {{ t('gallery.toNews') }} <Icon name="arrow-right" :size="16" />
          </NuxtLink>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>
