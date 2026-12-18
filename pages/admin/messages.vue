<script setup lang="ts">
defineI18nRoute(false)
definePageMeta({ layout: 'admin', middleware: 'admin' })
useHead({ title: 'Murojaatlar' })

interface Msg { id: string; name: string; phone: string; email: string | null; topic: string; staff: string | null; message: string; status: string; created_at: string }
const TOPIC: Record<string, string> = { admission: 'Qabul', education: "Ta'lim", appointment: 'Qabulga yozilish', other: 'Boshqa' }
const STATUS: Record<string, string> = { new: 'Yangi', read: "O'qilgan", done: 'Javob berilgan' }
const { api, notify } = useAdmin()
const status = ref('')
const { data, refresh } = await useAsyncData('admin-messages', () => api<Msg[]>('/api/admin/messages', { query: { status: status.value || undefined } }), { watch: [status] })
const { data: content } = await useAsyncData('admin-staff-names', () => api<{ id: number; name: string }[]>('/api/admin/staff'))
const staffName = (id: string | null) => content.value?.find((s) => String(s.id) === id)?.name
const openId = ref<string | null>(null)

async function setStatus(m: Msg, s: string) {
  await api(`/api/admin/messages/${m.id}`, { method: 'PATCH', body: { status: s } })
  m.status = s
}
async function toggle(m: Msg) {
  openId.value = openId.value === m.id ? null : m.id
  if (openId.value && m.status === 'new') await setStatus(m, 'read')
}
const toDelete = ref<Msg | null>(null)
const confirmOpen = computed({ get: () => !!toDelete.value, set: (v) => !v && (toDelete.value = null) })
async function remove() {
  await api(`/api/admin/messages/${toDelete.value!.id}`, { method: 'DELETE' })
  notify('Murojaat o\'chirildi')
  refresh()
}
</script>

<template>
  <AdminPage title="Murojaatlar" lead="Saytdagi aloqa formasi orqali yuborilgan xabarlar">
    <div class="mb-4 flex flex-wrap gap-2">
      <Chip v-for="(l, k) in { '': 'Barchasi', ...STATUS }" :key="k" :active="status === k" @click="status = k">{{ l }}</Chip>
    </div>
    <ul class="space-y-3">
      <li v-for="m in data" :key="m.id" class="adm-card overflow-hidden">
        <button type="button" class="flex w-full flex-wrap items-center gap-x-4 gap-y-1 p-4 text-left" :aria-expanded="openId === m.id" @click="toggle(m)">
          <span class="h-2.5 w-2.5 shrink-0 rounded-full" :class="m.status === 'new' ? 'bg-gold-500' : m.status === 'done' ? 'bg-green-600' : 'bg-ink-500'" :title="STATUS[m.status]" />
          <span class="font-semibold">{{ m.name }}</span>
          <span class="rounded-chip bg-ink-700 px-2.5 py-0.5 text-xs">{{ TOPIC[m.topic] ?? m.topic }}</span>
          <span class="line-clamp-1 min-w-0 flex-1 text-sm text-txt-300">{{ m.message }}</span>
          <span class="text-xs text-txt-300">{{ fmtDateTime(m.created_at) }}</span>
        </button>
        <div v-if="openId === m.id" class="border-t border-ink-600 p-5">
          <dl class="grid gap-3 text-sm sm:grid-cols-3">
            <div><dt class="text-txt-300">Telefon</dt><dd><a :href="`tel:${m.phone.replace(/[^\d+]/g, '')}`" class="text-accent hover:underline">{{ m.phone }}</a></dd></div>
            <div><dt class="text-txt-300">Email</dt><dd><a v-if="m.email" :href="`mailto:${m.email}`" class="text-accent hover:underline">{{ m.email }}</a><span v-else>—</span></dd></div>
            <div><dt class="text-txt-300">Raqam</dt><dd>{{ m.id }}</dd></div>
            <div v-if="m.staff" class="sm:col-span-3"><dt class="text-txt-300">Xodim</dt><dd>{{ staffName(m.staff) ?? m.staff }}</dd></div>
          </dl>
          <p class="mt-4 whitespace-pre-line rounded-btn bg-ink-900 p-4 text-[15px] leading-relaxed">{{ m.message }}</p>
          <div class="mt-4 flex flex-wrap gap-2">
            <button v-for="(l, k) in STATUS" :key="k" type="button" class="adm-btn" :class="m.status === k ? 'adm-btn-primary' : ''" @click="setStatus(m, k)">{{ l }}</button>
            <button type="button" class="adm-btn adm-btn-danger ml-auto" @click="toDelete = m">O'chirish</button>
          </div>
        </div>
      </li>
      <li v-if="!data?.length" class="adm-card p-10 text-center text-txt-300">Murojaat yo'q</li>
    </ul>
    <AdminConfirm v-model="confirmOpen" title="Murojaatni o'chirish" text="Bu amalni qaytarib bo'lmaydi." ok-label="O'chirish" @ok="remove" />
  </AdminPage>
</template>
