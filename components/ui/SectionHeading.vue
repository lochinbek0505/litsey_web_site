<script setup lang="ts">
withDefaults(defineProps<{ kicker?: string; title: string; as?: 'h1' | 'h2'; id?: string }>(), {
  kicker: '',
  as: 'h2',
  id: undefined,
})
</script>

<template>
  <div class="flex flex-wrap items-end justify-between gap-4">
    <div>
      <p v-if="kicker" class="kicker mb-3">{{ kicker }}</p>
      <component
        :is="as"
        :id="id"
        class="font-serif text-txt"
        :class="as === 'h1' ? 'text-[40px] leading-tight md:text-h1' : 'text-[30px] leading-tight md:text-h2'"
      >
        {{ title }}
      </component>
    </div>
    <slot />
  </div>
</template>
