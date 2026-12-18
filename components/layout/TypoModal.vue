<script setup lang="ts">
const { t } = useI18n()
const route = useRoute()
const { open, selected, context } = useTypoReport()
const comment = ref('')
const status = ref<'idle' | 'sending' | 'ok' | 'error'>('idle')

watch(open, (v) => {
  if (v) {
    status.value = 'idle'
    comment.value = ''
  }
})

async function send() {
  if (!selected.value) return
  status.value = 'sending'
  try {
    await $fetch('/api/typo', {
      method: 'POST',
      body: { text: selected.value, context: context.value, comment: comment.value, page: route.fullPath },
    })
    status.value = 'ok'
    setTimeout(() => (open.value = false), 1800)
  } catch {
    status.value = 'error'
  }
}
</script>

<template>
  <Modal v-model="open" :title="t('typo.title')">
    <div v-if="status === 'ok'" class="flex items-center gap-3 rounded-btn bg-ink-700 p-4 text-txt" role="status">
      <Icon name="check" class="text-accent" /> {{ t('typo.thanks') }}
    </div>
    <form v-else class="space-y-5" @submit.prevent="send">
      <div>
        <p class="mb-2 text-sm font-semibold text-txt-200">{{ t('typo.selected') }}</p>
        <blockquote v-if="selected" class="rounded-btn border-l-4 border-gold-500 bg-ink-700 px-4 py-3 text-txt">«{{ selected }}»</blockquote>
        <p v-else class="rounded-btn bg-ink-700 px-4 py-3 text-txt-300">{{ t('typo.hint') }}</p>
      </div>
      <div>
        <label for="typo-comment" class="mb-2 block text-sm font-semibold text-txt-200">{{ t('typo.comment') }}</label>
        <textarea id="typo-comment" v-model="comment" rows="3" maxlength="500" class="w-full rounded-btn border border-ink-500 bg-ink-900 px-4 py-3 text-txt placeholder:text-txt-400 focus:border-gold-500 focus:outline-none" />
      </div>
      <p v-if="status === 'error'" class="text-sm text-accent" role="alert">{{ t('typo.error') }}</p>
      <div class="flex justify-end gap-3">
        <BaseButton variant="outline" @click="open = false">{{ t('typo.cancel') }}</BaseButton>
        <BaseButton type="submit" :disabled="!selected || status === 'sending'">{{ t('typo.send') }}</BaseButton>
      </div>
    </form>
  </Modal>
</template>
