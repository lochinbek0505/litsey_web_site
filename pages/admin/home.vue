<script setup lang="ts">
import type { SiteSettings, StatItem, GalleryImage } from '~/composables/useData'
defineI18nRoute(false)
definePageMeta({ layout: 'admin', middleware: 'admin' })
useHead({ title: 'Bosh sahifa' })
const { upload, notify } = useAdmin()
const site = await useContentEditor<SiteSettings>('site')
type Stat = StatItem & { label: Record<string, string> }
const stats = await useContentEditor<Stat[]>('stats')

const uploading = ref(false)
async function onHero(e: Event) {
  const f = (e.target as HTMLInputElement).files
  if (!f?.length) return
  uploading.value = true
  try {
    const r = await upload<{ images: GalleryImage[] }>('site', f)
    site.data.value.hero = r.images[0]!.src
    notify('Rasm yuklandi — saqlashni unutmang')
  } finally {
    uploading.value = false
  }
}
const addStat = () => stats.data.value.push({ key: `s${Date.now().toString(36)}`, value: 0, suffix: '', label: { uz: '', ru: '', en: '' } })
</script>

<template>
  <AdminPage title="Bosh sahifa" lead="Hero rasmi, video sayohat va “Litsey raqamlarda” statistikasi. Sarlavha va matnlar — Matnlar → Bosh sahifa.">
    <template #actions>
      <NuxtLink to="/admin/texts?s=home" class="adm-btn"><Icon name="file" :size="15" />Bosh sahifa matnlari</NuxtLink>
    </template>
    <div class="grid gap-6 lg:grid-cols-[1.2fr_1fr]">
      <section class="adm-card p-6">
        <h2 class="font-sans text-lg font-semibold">Hero rasmi</h2>
        <div class="mt-4 overflow-hidden rounded-card bg-ink-700"><SmartImg :src="site.data.value.hero" alt="" width="800" height="600" class="aspect-[4/3] w-full object-cover" /></div>
        <label class="adm-btn mt-3 cursor-pointer"><Icon name="image" :size="15" />{{ uploading ? 'Yuklanmoqda…' : 'Yangi rasm yuklash' }}<input type="file" accept="image/*" class="sr-only" @change="onHero"></label>
        <p class="mt-2 text-xs text-txt-300">Gorizontal (4:3) rasm tavsiya etiladi. Faqat litseyning haqiqiy fotosuratlaridan foydalaning.</p>
      </section>
      <section class="adm-card space-y-4 p-6">
        <h2 class="font-sans text-lg font-semibold">Video sayohat</h2>
        <div>
          <label class="adm-label" for="h-video">Telegram post havolasi</label>
          <input id="h-video" v-model="site.data.value.videoPost" class="adm-input" placeholder="IIVsamAl/5944 yoki https://t.me/IIVsamAl/5944">
          <p class="mt-1 text-xs text-txt-300">“Video sayohat” tugmasi shu postdagi videoni ochadi.</p>
        </div>
        <a v-if="site.data.value.videoPost" :href="`https://t.me/${site.data.value.videoPost.replace(/^https?:\/\/t\.me\//, '')}`" target="_blank" class="adm-btn"><Icon name="play" :size="13" />Postni ochish</a>
        <SaveBar :dirty="site.dirty.value" :saving="site.saving.value" @save="site.save" @reset="site.reload" />
      </section>
    </div>

    <section class="adm-card mt-6 p-6">
      <div class="flex items-center justify-between">
        <h2 class="font-sans text-lg font-semibold">Statistika kartalari</h2>
        <button type="button" class="adm-btn" :disabled="stats.data.value.length >= 8" @click="addStat">+ Karta qo'shish</button>
      </div>
      <ul class="mt-4 space-y-3">
        <li v-for="(s, i) in stats.data.value" :key="s.key" class="grid gap-3 rounded-btn border border-ink-600 p-4 md:grid-cols-[140px_90px_1fr_auto] md:items-start">
          <div><label class="adm-label" :for="`st-v-${i}`">Qiymat</label><input :id="`st-v-${i}`" v-model.number="s.value" type="number" min="0" class="adm-input"></div>
          <div><label class="adm-label" :for="`st-s-${i}`">Belgi</label><input :id="`st-s-${i}`" v-model="s.suffix" class="adm-input" maxlength="4" placeholder="%"></div>
          <LocalizedInput v-model="s.label" label="Yorliq" />
          <div class="flex gap-1 md:mt-7">
            <button type="button" class="adm-btn !px-2.5" aria-label="Yuqoriga" @click="moveItem(stats.data.value, i, -1)"><Icon name="arrow-left" :size="14" class="rotate-90" /></button>
            <button type="button" class="adm-btn !px-2.5" aria-label="Pastga" @click="moveItem(stats.data.value, i, 1)"><Icon name="arrow-right" :size="14" class="rotate-90" /></button>
            <button type="button" class="adm-btn adm-btn-danger !px-2.5" aria-label="O'chirish" @click="stats.data.value.splice(i, 1)"><Icon name="close" :size="14" /></button>
          </div>
        </li>
      </ul>
      <SaveBar :dirty="stats.dirty.value" :saving="stats.saving.value" @save="stats.save" @reset="stats.reload" />
    </section>
  </AdminPage>
</template>
