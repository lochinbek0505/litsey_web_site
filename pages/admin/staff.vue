<script setup lang="ts">
import type { StaffMember } from '~/composables/useData'
defineI18nRoute(false)
definePageMeta({ layout: 'admin', middleware: 'admin' })
useHead({ title: 'Xodimlar' })

type Row = StaffMember & { sort: number; visible: boolean }
type L = Record<string, string>
const { api, upload, notify } = useAdmin()
const { data, refresh } = await useAsyncData('admin-staff', () => api<Row[]>('/api/admin/staff'))

const blank = () => ({ id: 0, dept: 'Pedagoglar', name: '', rank: {} as L, role: {} as L, exp: 0, days: {} as L, bio: {} as L, img: '', sort: 0, visible: true })
const edit = ref<ReturnType<typeof blank> | null>(null)
const open = computed({ get: () => !!edit.value, set: (v) => !v && (edit.value = null) })
function start(r?: Row) {
  edit.value = r
    ? { id: r.id, dept: r.dept, name: r.name, rank: { ...(r.rank as L) }, role: { ...(r.role as L) }, exp: r.exp, days: { ...(r.days as L) }, bio: { ...(r.bio as L) }, img: r.img ?? '', sort: r.sort, visible: r.visible }
    : { ...blank(), sort: (data.value?.length ?? 0) + 1 }
}
const uploading = ref(false)
async function onPhoto(e: Event) {
  const f = (e.target as HTMLInputElement).files
  if (!f?.length || !edit.value) return
  uploading.value = true
  try {
    edit.value.img = (await upload<{ url: string }>('portrait', f)).url
  } finally {
    uploading.value = false
  }
}
const saving = ref(false)
async function save() {
  if (!edit.value) return
  saving.value = true
  try {
    const { id, ...body } = edit.value
    if (id) await api(`/api/admin/staff/${id}`, { method: 'PATCH', body })
    else await api('/api/admin/staff', { method: 'POST', body })
    notify('Saqlandi')
    edit.value = null
    refresh()
  } finally {
    saving.value = false
  }
}
const toDelete = ref<Row | null>(null)
const confirmOpen = computed({ get: () => !!toDelete.value, set: (v) => !v && (toDelete.value = null) })
async function remove() {
  await api(`/api/admin/staff/${toDelete.value!.id}`, { method: 'DELETE' })
  notify('Xodim o\'chirildi')
  refresh()
}
</script>

<template>
  <AdminPage title="Xodimlar" lead="Saytdagi “Xodimlar tarkibi” bo'limi. Fotosuratni faqat xodimning roziligi bilan joylang.">
    <template #actions>
      <button type="button" class="adm-btn adm-btn-primary" @click="start()"><Icon name="user" :size="16" />Xodim qo'shish</button>
    </template>
    <ul class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      <li v-for="s in data" :key="s.id" class="adm-card overflow-hidden" :class="s.visible ? '' : 'opacity-60'">
        <div class="aspect-[3/4]"><StaffPortrait :name="s.name" :src="s.img" :uniform="s.dept !== 'Pedagoglar'" /></div>
        <div class="p-4">
          <p class="text-xs font-semibold uppercase tracking-[.12em] text-accent">{{ s.dept }}</p>
          <p class="mt-1 font-semibold">{{ s.name }}</p>
          <p class="text-sm text-txt-300">{{ (s.role as L).uz }}</p>
          <div class="mt-3 flex gap-2">
            <button type="button" class="adm-btn flex-1" @click="start(s)">Tahrirlash</button>
            <button type="button" class="adm-btn adm-btn-danger !px-2.5" aria-label="O'chirish" @click="toDelete = s"><Icon name="close" :size="15" /></button>
          </div>
        </div>
      </li>
    </ul>

    <Modal v-model="open" :title="edit?.id ? 'Xodimni tahrirlash' : 'Yangi xodim'" wide>
      <form v-if="edit" class="grid gap-6 md:grid-cols-[220px_1fr]" @submit.prevent="save">
        <div>
          <div class="aspect-[3/4] overflow-hidden rounded-card"><StaffPortrait :name="edit.name || '?'" :src="edit.img || undefined" :uniform="edit.dept !== 'Pedagoglar'" /></div>
          <label class="adm-btn mt-3 w-full cursor-pointer"><Icon name="image" :size="15" />{{ uploading ? 'Yuklanmoqda…' : 'Fotosurat yuklash' }}<input type="file" accept="image/*" class="sr-only" @change="onPhoto"></label>
          <button v-if="edit.img" type="button" class="adm-btn mt-2 w-full" @click="edit.img = ''">Fotoni olib tashlash</button>
          <p class="mt-2 text-xs text-txt-300">3:4 nisbatga avtomatik kesiladi (yuz markazda qoladi).</p>
        </div>
        <div class="space-y-4">
          <div class="grid gap-4 sm:grid-cols-2">
            <div><label class="adm-label" for="s-name">F.I.Sh. *</label><input id="s-name" v-model="edit.name" class="adm-input" required minlength="3"></div>
            <div>
              <label class="adm-label" for="s-dept">Bo'lim</label>
              <select id="s-dept" v-model="edit.dept" class="adm-input"><option v-for="d in DEPTS" :key="d" :value="d">{{ d }}</option></select>
            </div>
            <div><label class="adm-label" for="s-exp">Tajriba (yil)</label><input id="s-exp" v-model.number="edit.exp" type="number" min="0" max="70" class="adm-input"></div>
            <div><label class="adm-label" for="s-sort">Tartib raqami</label><input id="s-sort" v-model.number="edit.sort" type="number" min="0" class="adm-input"></div>
          </div>
          <LocalizedInput v-model="edit.role" label="Lavozim" required />
          <LocalizedInput v-model="edit.rank" label="Unvon / toifa" />
          <LocalizedInput v-model="edit.days" label="Qabul kunlari" />
          <LocalizedInput v-model="edit.bio" label="Qisqacha ma'lumot" textarea />
          <label class="flex items-center gap-2"><input v-model="edit.visible" type="checkbox" class="h-4 w-4 accent-gold-500">Saytda ko'rsatish</label>
          <div class="flex justify-end gap-2 border-t border-ink-600 pt-4">
            <button type="button" class="adm-btn" @click="edit = null">Bekor qilish</button>
            <button type="submit" class="adm-btn adm-btn-primary" :disabled="saving || uploading">Saqlash</button>
          </div>
        </div>
      </form>
    </Modal>
    <AdminConfirm v-model="confirmOpen" title="Xodimni o'chirish" :text="`${toDelete?.name} saytdan o'chiriladi.`" ok-label="O'chirish" @ok="remove" />
  </AdminPage>
</template>
