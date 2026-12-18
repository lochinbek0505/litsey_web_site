<script setup lang="ts">
import type { ScheduleData } from '~/composables/useData'
defineI18nRoute(false)
definePageMeta({ layout: 'admin', middleware: 'admin' })
useHead({ title: 'Dars jadvali' })
const { data, dirty, saving, save, reload } = await useContentEditor<ScheduleData>('schedule')
// Fan nomlari "Matnlar → Ta'lim → subjects" ro'yxatidan (tartib raqami bo'yicha bog'langan)
const { tm, rt } = useI18n()
const subjects = computed(() => (tm('education.subjects') as unknown as unknown[]).map((v) => rt(v as never)))
const days = computed(() => (tm('education.daysShort') as unknown as unknown[]).map((v) => rt(v as never)))
watch(subjects, (s) => {
  while (data.value.subjectHours.length < s.length) data.value.subjectHours.push(0)
}, { immediate: true })
function addSlot() {
  data.value.slots.push('')
  data.value.grid.push(Array(days.value.length).fill(0))
}
function removeSlot(i: number) {
  data.value.slots.splice(i, 1)
  data.value.grid.splice(i, 1)
}
</script>

<template>
  <AdminPage title="Dars jadvali" lead="“Ta'lim” sahifasidagi haftalik jadval va fanlar bo'yicha soatlar">
    <template #actions><NuxtLink to="/admin/texts?s=education" class="adm-btn">Fanlar ro'yxati va kun tartibi</NuxtLink></template>
    <section class="adm-card overflow-x-auto p-6">
      <h2 class="font-sans text-lg font-semibold">Haftalik jadval</h2>
      <table class="mt-4 w-full min-w-[900px]">
        <thead><tr><th class="adm-th">Vaqt</th><th v-for="d in days" :key="d" class="adm-th">{{ d }}</th><th class="adm-th" /></tr></thead>
        <tbody>
          <tr v-for="(row, r) in data.grid" :key="r">
            <td class="adm-td"><input v-model="data.slots[r]" class="adm-input !w-36" placeholder="08:30–09:50" :aria-label="`${r + 1}-para vaqti`"></td>
            <td v-for="(_, c) in days" :key="c" class="adm-td">
              <select v-model.number="row[c]" class="adm-input !px-2 text-sm" :aria-label="`${days[c]}, ${r + 1}-para`">
                <option v-for="(s, si) in subjects" :key="si" :value="si">{{ s }}</option>
              </select>
            </td>
            <td class="adm-td"><button type="button" class="adm-btn adm-btn-danger !px-2.5" aria-label="Parani o'chirish" @click="removeSlot(r)"><Icon name="close" :size="14" /></button></td>
          </tr>
        </tbody>
      </table>
      <button type="button" class="adm-btn mt-3" :disabled="data.slots.length >= 8" @click="addSlot">+ Para qo'shish</button>
    </section>
    <section class="adm-card mt-6 p-6">
      <h2 class="font-sans text-lg font-semibold">Fanlar bo'yicha haftalik soat</h2>
      <ul class="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        <li v-for="(s, i) in subjects" :key="i" class="flex items-center justify-between gap-3 rounded-btn border border-ink-600 px-4 py-2">
          <label :for="`h-${i}`" class="text-[15px]">{{ s }}</label>
          <input :id="`h-${i}`" v-model.number="data.subjectHours[i]" type="number" min="0" max="40" class="adm-input !w-20">
        </li>
      </ul>
    </section>
    <SaveBar :dirty="dirty" :saving="saving" @save="save" @reset="reload" />
  </AdminPage>
</template>
