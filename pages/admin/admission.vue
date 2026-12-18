<script setup lang="ts">
import type { AdmissionData } from '~/composables/useData'
defineI18nRoute(false)
definePageMeta({ layout: 'admin', middleware: 'admin' })
useHead({ title: 'Qabul' })
const { data, dirty, saving, save, reload } = await useContentEditor<AdmissionData>('admission')

const STEP: Record<string, string> = { apply: 'Ariza qabuli', medical: "Tibbiy ko'rik", fitness: 'Jismoniy sinov', test: 'Test' }
// <input type="date"> uchun ISO ↔ YYYY-MM-DD (Samarqand vaqti, UTC+5)
const toDay = (iso: string) => new Date(new Date(iso).getTime() + 5 * 3600_000).toISOString().slice(0, 10)
const fromDay = (d: string, end = false) => `${d}T${end ? '18:00:00' : '09:00:00'}+05:00`
function setDate(obj: { start?: string; end?: string }, k: 'start' | 'end', v: string) {
  if (v) obj[k] = fromDay(v, k === 'end')
}
const addYear = () => data.value.results.unshift({ year: (data.value.results[0]?.year ?? 2026) + 1, applicants: 0, admitted: 1 })
</script>

<template>
  <AdminPage title="Qabul" lead="Qabul kampaniyasi sanalari (bosh sahifadagi teskari sanoq va bosqichlar) va yillar bo'yicha natijalar">
    <template #actions>
      <NuxtLink to="/admin/texts?s=admission" class="adm-btn"><Icon name="file" :size="15" />Shartlar, hujjatlar, FAQ matnlari</NuxtLink>
    </template>
    <form class="space-y-6" @submit.prevent="save">
      <section class="adm-card p-6">
        <h2 class="font-sans text-lg font-semibold">Qabul kampaniyasi</h2>
        <div class="mt-4 grid gap-4 sm:grid-cols-4">
          <div><label class="adm-label" for="a-y">Yil</label><input id="a-y" v-model.number="data.campaign.year" type="number" class="adm-input"></div>
          <div><label class="adm-label" for="a-s">O'rinlar soni</label><input id="a-s" v-model.number="data.campaign.seats" type="number" min="0" class="adm-input"></div>
          <div><label class="adm-label" for="a-st">Hujjat qabuli boshlanishi</label><input id="a-st" type="date" class="adm-input" :value="toDay(data.campaign.start)" @change="setDate(data.campaign, 'start', ($event.target as HTMLInputElement).value)"></div>
          <div><label class="adm-label" for="a-en">Hujjat qabuli tugashi</label><input id="a-en" type="date" class="adm-input" :value="toDay(data.campaign.end)" @change="setDate(data.campaign, 'end', ($event.target as HTMLInputElement).value)"></div>
        </div>
        <h3 class="mt-6 text-sm font-semibold text-txt-200">Bosqichlar</h3>
        <ol class="mt-2 grid gap-3 md:grid-cols-2">
          <li v-for="(s, i) in data.campaign.steps" :key="s.key" class="rounded-btn border border-ink-600 p-4">
            <p class="font-semibold">{{ i + 1 }}. {{ STEP[s.key] }}</p>
            <div class="mt-2 grid grid-cols-2 gap-3">
              <label class="text-xs text-txt-300">Boshlanishi<input type="date" class="adm-input mt-1" :value="toDay(s.start)" @change="setDate(s, 'start', ($event.target as HTMLInputElement).value)"></label>
              <label class="text-xs text-txt-300">Tugashi<input type="date" class="adm-input mt-1" :value="toDay(s.end)" @change="setDate(s, 'end', ($event.target as HTMLInputElement).value)"></label>
            </div>
          </li>
        </ol>
        <p class="mt-3 text-xs text-txt-300">Bosh sahifadagi “1-iyun — 15-iyul” yozuvi va bosqich tavsiflari — Matnlar → Bosh sahifa / Qabul bo'limida.</p>
      </section>

      <section class="adm-card p-6">
        <div class="flex items-center justify-between">
          <h2 class="font-sans text-lg font-semibold">Natijalar jadvali</h2>
          <button type="button" class="adm-btn" @click="addYear">+ Yil qo'shish</button>
        </div>
        <table class="mt-4 w-full">
          <thead><tr><th class="adm-th">Yil</th><th class="adm-th">Arizalar</th><th class="adm-th">Qabul qilindi</th><th class="adm-th">Tanlov</th><th class="adm-th" /></tr></thead>
          <tbody>
            <tr v-for="(r, i) in data.results" :key="i">
              <td class="adm-td"><input v-model.number="r.year" type="number" class="adm-input !w-28" :aria-label="`${i + 1}-qator yili`"></td>
              <td class="adm-td"><input v-model.number="r.applicants" type="number" min="0" class="adm-input" aria-label="Arizalar"></td>
              <td class="adm-td"><input v-model.number="r.admitted" type="number" min="1" class="adm-input" aria-label="Qabul qilindi"></td>
              <td class="adm-td text-txt-300">{{ r.admitted ? (r.applicants / r.admitted).toFixed(1) : '—' }} : 1</td>
              <td class="adm-td text-right"><button type="button" class="adm-btn adm-btn-danger !px-2.5" aria-label="O'chirish" @click="data.results.splice(i, 1)"><Icon name="close" :size="14" /></button></td>
            </tr>
          </tbody>
        </table>
      </section>
      <SaveBar :dirty="dirty" :saving="saving" @save="save" @reset="reload" />
    </form>
  </AdminPage>
</template>
