<script setup lang="ts">
defineI18nRoute(false)
definePageMeta({ layout: 'admin', middleware: 'admin' })
useHead({ title: 'Xato xabarlari' })

interface Typo { id: string; text: string; context: string | null; comment: string | null; page: string | null; status: string; created_at: string }
const { api, notify } = useAdmin()
const { data, refresh } = await useAsyncData('admin-typos', () => api<Typo[]>('/api/admin/typos'))
async function done(t: Typo) {
  await api(`/api/admin/typos/${t.id}`, { method: 'PATCH', body: { status: t.status === 'done' ? 'new' : 'done' } })
  refresh()
}
async function remove(t: Typo) {
  await api(`/api/admin/typos/${t.id}`, { method: 'DELETE' })
  notify('O\'chirildi')
  refresh()
}
// Kontekstda belgilangan matnni ajratib ko'rsatish
const parts = (t: Typo) => {
  const c = t.context ?? ''
  const i = c.indexOf(t.text)
  return i < 0 ? null : [c.slice(Math.max(0, i - 80), i), t.text, c.slice(i + t.text.length, i + t.text.length + 80)]
}
</script>

<template>
  <AdminPage title="Xato xabarlari" lead="Foydalanuvchilar Ctrl+Enter orqali yuborgan imlo xatolari">
    <ul class="space-y-3">
      <li v-for="t in data" :key="t.id" class="adm-card p-5" :class="t.status === 'done' ? 'opacity-60' : ''">
        <div class="flex flex-wrap items-center justify-between gap-2 text-xs text-txt-300">
          <a v-if="t.page" :href="t.page" target="_blank" class="inline-flex items-center gap-1 text-accent hover:underline"><Icon name="external" :size="12" />{{ t.page }}</a>
          <span>{{ fmtDateTime(t.created_at) }}</span>
        </div>
        <p class="mt-3 text-[15px] leading-relaxed">
          <template v-if="parts(t)">…{{ parts(t)![0] }}<mark class="rounded bg-gold-500 px-1 text-ink-950">{{ parts(t)![1] }}</mark>{{ parts(t)![2] }}…</template>
          <mark v-else class="rounded bg-gold-500 px-1 text-ink-950">{{ t.text }}</mark>
        </p>
        <p v-if="t.comment" class="mt-2 text-sm text-txt-200"><b>Izoh:</b> {{ t.comment }}</p>
        <div class="mt-4 flex gap-2">
          <button type="button" class="adm-btn" @click="done(t)"><Icon name="check" :size="15" />{{ t.status === 'done' ? 'Qayta ochish' : 'Tuzatildi' }}</button>
          <button type="button" class="adm-btn adm-btn-danger" @click="remove(t)">O'chirish</button>
        </div>
      </li>
      <li v-if="!data?.length" class="adm-card p-10 text-center text-txt-300">Xabar yo'q</li>
    </ul>
  </AdminPage>
</template>
