<script setup lang="ts">
defineProps<{ id: string; label: string; error?: string; required?: boolean }>()
</script>

<template>
  <div>
    <label :for="id" class="mb-2 block text-sm font-semibold text-txt-200">
      {{ label }}<span v-if="required" class="text-accent" aria-hidden="true"> *</span>
    </label>
    <slot :invalid="!!error" :describedby="error ? `${id}-err` : undefined" />
    <p v-if="error" :id="`${id}-err`" class="mt-1.5 flex items-center gap-1.5 text-sm text-accent" role="alert">
      <Icon name="close" :size="14" />{{ error }}
    </p>
  </div>
</template>
