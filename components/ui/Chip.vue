<script setup lang="ts">
withDefaults(defineProps<{ active?: boolean; as?: 'button' | 'span'; size?: 'sm' | 'md' }>(), {
  active: false,
  as: 'button',
  size: 'md',
})
</script>

<template>
  <component
    :is="as"
    :type="as === 'button' ? 'button' : undefined"
    :aria-pressed="as === 'button' ? active : undefined"
    class="inline-flex shrink-0 items-center whitespace-nowrap rounded-chip font-semibold transition-colors duration-200"
    :class="[
      size === 'sm' ? 'px-3 py-1 text-xs' : 'px-4 py-2 text-sm',
      active
        ? 'bg-gold-500 text-ink-950'
        : as === 'button'
          ? 'border border-ink-500 text-txt-200 hover:border-gold-500 hover:text-accent'
          : 'bg-ink-600 text-txt-200',
    ]"
  >
    <slot />
  </component>
</template>
