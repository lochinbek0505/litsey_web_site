<script setup lang="ts">
import type { NewsCard } from '~/composables/useData'
defineI18nRoute(false)
definePageMeta({ layout: 'admin', middleware: 'admin' })
useHead({ title: 'Hamkorlar' })

interface Partner { id: string; mono: string; slug: string | null; name: Record<string, string> }
const { api } = useAdmin()
const { data, dirty, saving, save, reload } = await useContentEditor<Partner[]>('partners')
const { data: newsList } = await useAsyncData('admin-partner-news', () => api<{ items: NewsCard[] }>('/api/admin/news', { query: { limit: 100, status: 'published' } }))
const add = () => data.value.push({ id: `p${Date.now().toString(36)}`, mono: '', slug: null, name: {} })
</script>

<template>
  <AdminPage title="Hamkorlar" lead="Bosh sahifadagi “Hamkor tashkilotlar” bloki. Har bir hamkorni u haqidagi yangilikka bog'lash mumkin.">
    <template #actions><button type="button" class="adm-btn adm-btn-primary" @click="add">+ Hamkor qo'shish</button></template>
    <ul class="space-y-3">
      <li v-for="(p, i) in data" :key="p.id" class="adm-card grid gap-4 p-5 md:grid-cols-[110px_1fr_auto]">
        <div>
          <label class="adm-label" :for="`p-m-${i}`">Qisqartma</label>
          <input :id="`p-m-${i}`" v-model="p.mono" class="adm-input" maxlength="8" placeholder="SamDU">
          <span class="mt-3 inline-flex h-14 w-14 items-center justify-center rounded-full border border-ink-500 font-serif text-[13px] font-semibold text-accent">{{ p.mono }}</span>
        </div>
        <div class="space-y-3">
          <LocalizedInput v-model="p.name" label="To'liq nomi" required />
          <div>
            <label class="adm-label" :for="`p-n-${i}`">Bog'langan yangilik</label>
            <select :id="`p-n-${i}`" v-model="p.slug" class="adm-input">
              <option :value="null">— Yangiliklar sahifasi —</option>
              <option v-for="n in newsList?.items" :key="n.slug" :value="n.slug">{{ n.title }}</option>
            </select>
          </div>
        </div>
        <div class="flex gap-1 md:flex-col">
          <button type="button" class="adm-btn !px-2.5" aria-label="Yuqoriga" @click="moveItem(data, i, -1)"><Icon name="arrow-left" :size="14" class="rotate-90" /></button>
          <button type="button" class="adm-btn !px-2.5" aria-label="Pastga" @click="moveItem(data, i, 1)"><Icon name="arrow-right" :size="14" class="rotate-90" /></button>
          <button type="button" class="adm-btn adm-btn-danger !px-2.5" aria-label="O'chirish" @click="data.splice(i, 1)"><Icon name="close" :size="14" /></button>
        </div>
      </li>
    </ul>
    <SaveBar :dirty="dirty" :saving="saving" @save="save" @reset="reload" />
  </AdminPage>
</template>
