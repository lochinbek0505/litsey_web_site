<script setup lang="ts">
import type { LibraryItem } from '~/composables/useData'
defineI18nRoute(false)
definePageMeta({ layout: 'admin', middleware: 'admin' })
useHead({ title: 'Kutubxona' })
const CAT: Record<string, string> = { law: "Me'yoriy hujjatlar", edu: "Elektron ta'lim", lib: 'Elektron kutubxonalar', lang: 'Tillar' }
const { data, dirty, saving, save, reload } = await useContentEditor<LibraryItem[]>('library')
const add = () => data.value.unshift({ id: Math.max(0, ...data.value.map((x) => x.id)) + 1, cat: 'edu', title: '', author: '', url: 'https://' })
</script>

<template>
  <AdminPage title="Kutubxona" lead="“Kutubxona” sahifasidagi elektron resurslar. Fond, o'quv zali va ish vaqti matni — Matnlar → Kutubxona.">
    <template #actions>
      <NuxtLink to="/admin/texts?s=library" class="adm-btn">Kutubxona matnlari</NuxtLink>
      <button type="button" class="adm-btn adm-btn-primary" @click="add">+ Resurs qo'shish</button>
    </template>
    <div class="adm-card overflow-x-auto">
      <table class="w-full min-w-[860px]">
        <thead><tr><th class="adm-th">Nomi</th><th class="adm-th">Muallif / sayt</th><th class="adm-th">Havola</th><th class="adm-th">Toifa</th><th class="adm-th" /></tr></thead>
        <tbody>
          <tr v-for="(b, i) in data" :key="b.id">
            <td class="adm-td"><input v-model="b.title" class="adm-input" :aria-label="`${i + 1}-resurs nomi`" required></td>
            <td class="adm-td"><input v-model="b.author" class="adm-input" aria-label="Muallif"></td>
            <td class="adm-td"><input v-model="b.url" type="url" class="adm-input" aria-label="Havola" required></td>
            <td class="adm-td"><select v-model="b.cat" class="adm-input" aria-label="Toifa"><option v-for="(l, k) in CAT" :key="k" :value="k">{{ l }}</option></select></td>
            <td class="adm-td"><div class="flex gap-1"><a :href="b.url" target="_blank" class="adm-btn !px-2.5" aria-label="Ochish"><Icon name="external" :size="14" /></a><button type="button" class="adm-btn adm-btn-danger !px-2.5" aria-label="O'chirish" @click="data.splice(i, 1)"><Icon name="close" :size="14" /></button></div></td>
          </tr>
        </tbody>
      </table>
    </div>
    <SaveBar :dirty="dirty" :saving="saving" @save="save" @reset="reload" />
  </AdminPage>
</template>
