<script setup lang="ts">
defineProps<{ title: string; lead?: string }>()
</script>

<template>
  <div class="mx-auto max-w-6xl">
    <div class="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 class="font-serif text-3xl text-txt">{{ title }}</h1>
        <p v-if="lead" class="mt-1 text-txt-300">{{ lead }}</p>
      </div>
      <div class="flex flex-wrap gap-2"><slot name="actions" /></div>
    </div>
    <slot />
  </div>
</template>
