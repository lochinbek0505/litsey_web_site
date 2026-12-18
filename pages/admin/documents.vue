<script setup lang="ts">
import type { DocumentItem } from '~/composables/useData'
defineI18nRoute(false)
definePageMeta({ layout: 'admin', middleware: 'admin' })
useHead({ title: 'Hujjatlar' })

type L = Record<string, string>
type Row = DocumentItem & { sort: number; visible: boolean }
const CAT: Record<string, string> = { law: 'Qonunchilik', internal: 'Litsey hujjatlari', form: 'Namuna va blankalar' }
const KIND: Record<string, string> = { file: 'PDF fayl', lex: 'lex.uz havolasi', page: 'Sayt sahifasi', print: 'To\'ldiriladigan blanka', request: 'So\'rov orqali' }
const { api, upload, notify } = useAdmin()
const { data, refresh } = await useAsyncData('admin-docs', () => api<Row[]>('/api/admin/documents'))

const blank = () => ({ id: '', cat: 'internal', kind: 'file', url: '', number: '', date: '', title: {} as L, sort: 0, visible: true })
const edit = ref<ReturnType<typeof blank> | null>(null)
const open = computed({ get: () => !!edit.value, set: (v) => !v && (edit.value = null) })
function start(r?: Row) {
  edit.value = r
    ? { id: r.id, cat: r.cat, kind: r.kind, url: r.url ?? '', number: r.number ?? '', date: r.date ?? '', title: { ...(r.title as L) }, sort: r.sort, visible: r.visible }
    : { ...blank(), sort: (data.value?.length ?? 0) + 1 }
}
const uploading = ref(false)
async function onPdf(e: Event) {
  const f = (e.target as HTMLInputElement).files
  if (!f?.length || !edit.value) return
  uploading.value = true
  try {
    edit.value.url = (await upload<{ url: string }>('pdf', f)).url
    edit.value.kind = 'file'
    notify('PDF yuklandi')
  } finally {
    uploading.value = false
  }
}
async function save() {
  if (!edit.value) return
  const { id, ...body } = edit.value
  if (id) await api(`/api/admin/documents/${id}`, { method: 'PATCH', body })
  else await api('/api/admin/documents', { method: 'POST', body })
  notify('Saqlandi')
  edit.value = null
  refresh()
}
const toDelete = ref<Row | null>(null)
const confirmOpen = computed({ get: () => !!toDelete.value, set: (v) => !v && (toDelete.value = null) })
async function remove() {
  await api(`/api/admin/documents/${toDelete.value!.id}`, { method: 'DELETE' })
  notify('Hujjat o\'chirildi')
  refresh()
}
</script>

<template>
  <AdminPage title="Hujjatlar" lead="“Hujjatlar” sahifasidagi qonunlar, litsey hujjatlari (PDF) va blankalar">
    <template #actions>
      <button type="button" class="adm-btn adm-btn-primary" @click="start()"><Icon name="file" :size="16" />Hujjat qo'shish</button>
    </template>
    <div class="adm-card overflow-x-auto">
      <table class="w-full min-w-[720px]">
        <thead><tr><th class="adm-th">Nomi</th><th class="adm-th">Toifa</th><th class="adm-th">Turi</th><th class="adm-th text-right">Amallar</th></tr></thead>
        <tbody>
          <tr v-for="d in data" :key="d.id" :class="d.visible ? '' : 'opacity-60'">
            <td class="adm-td"><p class="font-medium">{{ (d.title as L).uz }}</p><p class="text-xs text-txt-300">{{ d.number }} {{ d.date }}</p></td>
            <td class="adm-td text-sm">{{ CAT[d.cat] }}</td>
            <td class="adm-td text-sm"><a v-if="d.url" :href="d.url" target="_blank" class="text-accent hover:underline">{{ KIND[d.kind] }}</a><span v-else>{{ KIND[d.kind] }}</span></td>
            <td class="adm-td"><div class="flex justify-end gap-1.5"><button type="button" class="adm-btn !h-9" @click="start(d)">Tahrirlash</button><button type="button" class="adm-btn adm-btn-danger !h-9 !px-2.5" aria-label="O'chirish" @click="toDelete = d"><Icon name="close" :size="15" /></button></div></td>
          </tr>
        </tbody>
      </table>
    </div>

    <Modal v-model="open" :title="edit?.id ? 'Hujjatni tahrirlash' : 'Yangi hujjat'" wide>
      <form v-if="edit" class="space-y-4" @submit.prevent="save">
        <LocalizedInput v-model="edit.title" label="Nomi" required />
        <div class="grid gap-4 sm:grid-cols-2">
          <div><label class="adm-label" for="d-cat">Toifa</label><select id="d-cat" v-model="edit.cat" class="adm-input"><option v-for="(l, k) in CAT" :key="k" :value="k">{{ l }}</option></select></div>
          <div><label class="adm-label" for="d-kind">Turi</label><select id="d-kind" v-model="edit.kind" class="adm-input"><option v-for="(l, k) in KIND" :key="k" :value="k">{{ l }}</option></select></div>
        </div>
        <div v-if="edit.kind !== 'request'">
          <label class="adm-label" for="d-url">{{ edit.kind === 'lex' ? 'lex.uz havolasi' : 'Manzil' }}</label>
          <div class="flex gap-2">
            <input id="d-url" v-model="edit.url" class="adm-input" :placeholder="edit.kind === 'lex' ? 'https://lex.uz/docs/-…' : '/uploads/docs/…pdf'">
            <label v-if="edit.kind === 'file'" class="adm-btn shrink-0 cursor-pointer"><Icon name="download" :size="15" />{{ uploading ? '…' : 'PDF yuklash' }}<input type="file" accept="application/pdf" class="sr-only" @change="onPdf"></label>
          </div>
        </div>
        <div class="grid gap-4 sm:grid-cols-3">
          <div><label class="adm-label" for="d-num">Raqami</label><input id="d-num" v-model="edit.number" class="adm-input" placeholder="O'RQ-637"></div>
          <div><label class="adm-label" for="d-date">Sana</label><input id="d-date" v-model="edit.date" type="date" class="adm-input"></div>
          <div><label class="adm-label" for="d-sort">Tartib</label><input id="d-sort" v-model.number="edit.sort" type="number" min="0" class="adm-input"></div>
        </div>
        <label class="flex items-center gap-2"><input v-model="edit.visible" type="checkbox" class="h-4 w-4 accent-gold-500">Saytda ko'rsatish</label>
        <div class="flex justify-end gap-2 border-t border-ink-600 pt-4">
          <button type="button" class="adm-btn" @click="edit = null">Bekor qilish</button>
          <button type="submit" class="adm-btn adm-btn-primary" :disabled="uploading">Saqlash</button>
        </div>
      </form>
    </Modal>
    <AdminConfirm v-model="confirmOpen" title="Hujjatni o'chirish" text="Hujjat (va yuklangan PDF fayl) o'chiriladi." ok-label="O'chirish" @ok="remove" />
  </AdminPage>
</template>
