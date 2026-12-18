<script setup lang="ts">
/** Pastki "Saqlash" paneli — o'zgarish bo'lganda paydo bo'ladi */
defineProps<{ dirty: boolean; saving: boolean }>()
defineEmits<{ save: []; reset: [] }>()
</script>

<template>
  <Transition name="swap">
    <div v-if="dirty" class="sticky bottom-4 z-10 mt-6 flex items-center justify-between gap-4 rounded-card border border-gold-500 bg-ink-800 p-3 pl-5 shadow-lift">
      <span class="text-sm text-txt-200">Saqlanmagan o'zgarishlar bor</span>
      <div class="flex gap-2">
        <button type="button" class="adm-btn" @click="$emit('reset')">Bekor qilish</button>
        <button type="button" class="adm-btn adm-btn-primary" :disabled="saving" @click="$emit('save')">{{ saving ? 'Saqlanmoqda…' : 'Saqlash' }}</button>
      </div>
    </div>
  </Transition>
</template>
