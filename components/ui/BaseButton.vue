<script setup lang="ts">
import type { RouteLocationRaw } from 'vue-router'
type Variant = 'gold' | 'outline' | 'ghost'
const props = withDefaults(
  defineProps<{
    variant?: Variant
    to?: RouteLocationRaw
    href?: string
    type?: 'button' | 'submit' | 'reset'
    size?: 'sm' | 'md' | 'lg'
    disabled?: boolean
    block?: boolean
    shine?: boolean
  }>(),
  { variant: 'gold', type: 'button', size: 'md', to: undefined, href: undefined, disabled: false, block: false, shine: false },
)
defineEmits<{ click: [MouseEvent] }>()

const localePath = useLocalePath()
const target = computed(() => (props.to ? localePath(props.to) : undefined))

const external = computed(() => !!props.href && /^https?:/.test(props.href))

const classes = computed(() => [
  'btn-arrow inline-flex items-center justify-center gap-2 rounded-btn font-semibold transition-colors duration-200 select-none',
  'disabled:cursor-not-allowed disabled:opacity-60',
  props.block ? 'w-full' : '',
  props.shine ? 'btn-shine' : '',
  {
    sm: 'h-9 px-4 text-sm',
    md: 'h-11 px-5 text-[15px]',
    lg: 'h-[52px] px-7 text-base',
  }[props.size],
  {
    gold: 'bg-gold-500 text-ink-950 hover:bg-[#ffc81f] active:bg-gold-500',
    outline: 'border border-ink-400 text-txt hover:border-gold-500 hover:text-accent',
    ghost: 'text-txt-200 hover:text-accent',
  }[props.variant],
])
</script>

<template>
  <NuxtLink v-if="target" :to="target" :class="classes"><slot /></NuxtLink>
  <a v-else-if="href" :href="href" :class="classes" :target="external ? '_blank' : undefined" :rel="external ? 'noopener noreferrer' : undefined"><slot /></a>
  <button v-else :type="type" :disabled="disabled" :class="classes" @click="$emit('click', $event)"><slot /></button>
</template>
