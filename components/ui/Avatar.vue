<script setup lang="ts">
const props = withDefaults(defineProps<{ name: string; src?: string; size?: number; ring?: boolean; active?: boolean }>(), {
  src: undefined,
  size: 52,
  ring: false,
  active: false,
})
const letters = computed(() => initials(props.name))
</script>

<template>
  <span
    class="relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full font-semibold transition-all duration-300"
    :class="[active ? 'scale-105 bg-gold-500 text-ink-950' : 'bg-ink-700 text-txt', ring ? 'ring-2 ring-gold-500 ring-offset-2 ring-offset-ink-800' : '']"
    :style="{ width: `${size}px`, height: `${size}px`, fontSize: `${Math.round(size * (size > 70 ? 0.36 : 0.31))}px`, fontFamily: size > 70 ? `'Playfair Display', serif` : undefined }"
  >
    <NuxtImg v-if="src" :src="src" :alt="name" :width="size" :height="size" loading="lazy" class="h-full w-full object-cover" />
    <span v-else aria-hidden="true">{{ letters }}</span>
  </span>
</template>
