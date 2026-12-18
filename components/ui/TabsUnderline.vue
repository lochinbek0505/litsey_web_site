<script setup lang="ts">
export interface TabItem {
  key: string
  label: string
  count?: number
}
const props = defineProps<{ items: TabItem[]; label: string; idPrefix?: string }>()
const model = defineModel<string>({ required: true })
const refs = ref<HTMLButtonElement[]>([])
const bar = reactive({ left: 0, width: 0, ready: false })

// Faol yorliq ostidagi gold chiziq silliq siljiydi
function measure() {
  const i = props.items.findIndex((x) => x.key === model.value)
  const el = refs.value[i]
  if (!el) return
  bar.left = el.offsetLeft
  bar.width = el.offsetWidth
  bar.ready = true
}
watch(model, () => nextTick(measure))
onMounted(() => {
  measure()
  useResizeObserver(refs.value[0]?.parentElement ?? null, measure)
})

function onKey(e: KeyboardEvent, i: number) {
  const n = props.items.length
  let next = -1
  if (e.key === 'ArrowRight') next = (i + 1) % n
  else if (e.key === 'ArrowLeft') next = (i - 1 + n) % n
  else if (e.key === 'Home') next = 0
  else if (e.key === 'End') next = n - 1
  if (next < 0) return
  e.preventDefault()
  model.value = props.items[next]!.key
  refs.value[next]?.focus()
}
</script>

<template>
  <div role="tablist" :aria-label="label" class="no-scrollbar relative -mx-4 flex gap-7 overflow-x-auto border-b border-ink-600 px-4 sm:mx-0 sm:px-0">
    <button
      v-for="(t, i) in items"
      :id="`${idPrefix ?? 'tab'}-${t.key}`"
      :key="t.key"
      ref="refs"
      type="button"
      role="tab"
      :aria-selected="model === t.key"
      :tabindex="model === t.key ? 0 : -1"
      class="relative -mb-px flex shrink-0 items-center gap-2 border-b-2 pb-3 pt-1 text-[15px] font-semibold transition-colors"
      :class="[model === t.key ? 'text-txt' : 'text-txt-300 hover:text-txt', bar.ready ? 'border-transparent' : model === t.key ? 'border-gold-500' : 'border-transparent']"
      @click="model = t.key"
      @keydown="onKey($event, i)"
    >
      {{ t.label }}
      <span v-if="t.count !== undefined" class="inline-flex h-5 min-w-5 items-center justify-center rounded-chip px-1.5 text-[11px] font-semibold transition-colors" :class="model === t.key ? 'bg-gold-500 text-ink-950' : 'bg-ink-600 text-txt-300'">{{ t.count }}</span>
    </button>
    <span
      v-if="bar.ready"
      class="pointer-events-none absolute bottom-0 h-0.5 bg-gold-500 transition-all duration-300 ease-out"
      :style="{ left: `${bar.left}px`, width: `${bar.width}px` }"
      aria-hidden="true"
    />
  </div>
</template>
