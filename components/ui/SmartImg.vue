<script setup lang="ts">
/** /img/... — @nuxt/image orqali; /uploads/... (server yuklagan, allaqachon webp) — oddiy <img> */
const props = withDefaults(
  defineProps<{ src: string; alt?: string; width?: number | string; height?: number | string; sizes?: string; loading?: 'lazy' | 'eager'; preload?: boolean }>(),
  { alt: '', width: undefined, height: undefined, sizes: undefined, loading: 'lazy', preload: false },
)
const isUpload = computed(() => props.src.startsWith('/uploads/') || /^https?:/.test(props.src))
</script>

<template>
  <img v-if="isUpload" :src="src" :alt="alt" :width="width" :height="height" :loading="preload ? 'eager' : loading" decoding="async">
  <NuxtImg v-else :src="src" :alt="alt" :width="width" :height="height" :sizes="sizes" :loading="loading" :preload="preload" />
</template>
