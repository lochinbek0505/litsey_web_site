<script setup lang="ts">
/** Tasdiqlash oynasi (brauzer confirm() o'rniga) */
withDefaults(defineProps<{ title: string; text?: string; okLabel?: string; danger?: boolean }>(), { text: '', okLabel: 'Tasdiqlash', danger: true })
const open = defineModel<boolean>({ required: true })
const emit = defineEmits<{ ok: [] }>()
const busy = ref(false)
async function ok() {
  busy.value = true
  try {
    emit('ok')
  } finally {
    busy.value = false
    open.value = false
  }
}

</script>

<template>
  <Modal v-model="open" :title="title">
    <p v-if="text" class="text-txt-200">{{ text }}</p>
    <div class="mt-6 flex justify-end gap-2">
      <button type="button" class="adm-btn" @click="open = false">Bekor qilish</button>
      <button type="button" class="adm-btn" :class="danger ? 'adm-btn-danger' : 'adm-btn-primary'" :disabled="busy" @click="ok">{{ okLabel }}</button>
    </div>
  </Modal>
</template>
