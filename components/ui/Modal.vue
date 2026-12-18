<script setup lang="ts">
withDefaults(defineProps<{ title: string; wide?: boolean; hideTitle?: boolean }>(), { wide: false, hideTitle: false })
const open = defineModel<boolean>({ required: true })
const { t } = useI18n()
const panel = ref<HTMLElement | null>(null)
const titleId = useId()
let lastFocus: HTMLElement | null = null

function close() {
  open.value = false
}

function focusables(): HTMLElement[] {
  return Array.from(
    panel.value?.querySelectorAll<HTMLElement>('a[href],button:not([disabled]),textarea,input,select,iframe,[tabindex]:not([tabindex="-1"])') ?? [],
  )
}

function onKey(e: KeyboardEvent) {
  if (e.key === 'Escape') {
    e.stopPropagation()
    close()
  } else if (e.key === 'Tab') {
    const f = focusables()
    if (!f.length) return
    const first = f[0]!
    const last = f[f.length - 1]!
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault()
      last.focus()
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault()
      first.focus()
    }
  }
}

watch(open, async (v) => {
  if (import.meta.server) return
  document.documentElement.style.overflow = v ? 'hidden' : ''
  if (v) {
    lastFocus = document.activeElement as HTMLElement
    await nextTick()
    ;(focusables()[0] ?? panel.value)?.focus()
  } else {
    lastFocus?.focus()
  }
})
onBeforeUnmount(() => {
  if (import.meta.client) document.documentElement.style.overflow = ''
})
defineExpose({ close })
</script>

<template>
  <Teleport to="body">
    <Transition name="fade">
      <div v-if="open" class="fixed inset-0 z-[80] flex items-center justify-center bg-ink-950/85 p-4 backdrop-blur-sm" @click.self="close" @keydown="onKey">
        <div
          ref="panel"
          role="dialog"
          aria-modal="true"
          :aria-labelledby="titleId"
          tabindex="-1"
          class="relative max-h-[92vh] w-full overflow-y-auto rounded-card border border-ink-600 bg-ink-800 shadow-lift"
          :class="wide ? 'max-w-4xl' : 'max-w-lg'"
        >
          <div class="flex items-center justify-between gap-4 border-b border-ink-600 px-6 py-4" :class="hideTitle ? 'sr-only' : ''">
            <h2 :id="titleId" class="font-serif text-xl text-txt">{{ title }}</h2>
          </div>
          <button
            type="button"
            class="absolute right-3 top-3 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-ink-700 text-txt-200 hover:text-accent"
            :aria-label="t('common.close')"
            @click="close"
          >
            <Icon name="close" />
          </button>
          <div :class="hideTitle ? '' : 'p-6'">
            <slot />
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>
