<script setup lang="ts">
import type { SiteSettings } from '~/composables/useData'
defineI18nRoute(false)
definePageMeta({ layout: 'admin', middleware: 'admin' })
useHead({ title: 'Sayt sozlamalari' })
const { data, dirty, saving, save, reload } = await useContentEditor<SiteSettings>('site')
const mapUrl = computed(() => `https://www.openstreetmap.org/?mlat=${data.value.geo.lat}&mlon=${data.value.geo.lng}#map=17/${data.value.geo.lat}/${data.value.geo.lng}`)
</script>

<template>
  <AdminPage title="Sayt sozlamalari" lead="Aloqa ma'lumotlari, havolalar va xarita — topbar, header, footer va “Aloqa” sahifasida ishlatiladi">
    <form class="grid gap-6 lg:grid-cols-2" @submit.prevent="save">
      <section class="adm-card space-y-4 p-6">
        <h2 class="font-sans text-lg font-semibold">Aloqa</h2>
        <div><label class="adm-label" for="s-phone">Ishonch telefoni</label><input id="s-phone" v-model="data.phone" class="adm-input" placeholder="+998 66 233-45-67" required></div>
        <div><label class="adm-label" for="s-email">Elektron pochta</label><input id="s-email" v-model="data.email" type="email" class="adm-input" required></div>
        <p class="text-sm text-txt-300">Manzil va ish vaqti matni — <NuxtLink to="/admin/texts?s=site" class="text-accent underline">Matnlar → Sayt</NuxtLink> bo'limida (4 tilda).</p>
      </section>
      <section class="adm-card space-y-4 p-6">
        <h2 class="font-sans text-lg font-semibold">Havolalar</h2>
        <div><label class="adm-label" for="s-tg">Telegram kanal</label><input id="s-tg" v-model="data.telegram" type="url" class="adm-input" placeholder="https://t.me/…"></div>
        <div><label class="adm-label" for="s-min">IIV rasmiy sayti</label><input id="s-min" v-model="data.ministry" type="url" class="adm-input"></div>
        <div><label class="adm-label" for="s-f">Tashkil topgan yil</label><input id="s-f" v-model.number="data.founded" type="number" min="1900" max="2100" class="adm-input"></div>
      </section>
      <section class="adm-card space-y-4 p-6 lg:col-span-2">
        <h2 class="font-sans text-lg font-semibold">Xaritadagi joylashuv</h2>
        <div class="grid gap-4 sm:grid-cols-[1fr_1fr_auto] sm:items-end">
          <div><label class="adm-label" for="s-lat">Kenglik (lat)</label><input id="s-lat" v-model.number="data.geo.lat" type="number" step="0.000001" class="adm-input"></div>
          <div><label class="adm-label" for="s-lng">Uzunlik (lng)</label><input id="s-lng" v-model.number="data.geo.lng" type="number" step="0.000001" class="adm-input"></div>
          <a :href="mapUrl" target="_blank" class="adm-btn"><Icon name="pin" :size="15" />Xaritada tekshirish</a>
        </div>
        <p class="text-xs text-txt-300">Koordinatani olish: openstreetmap.org yoki Google Maps'da joyni o'ng tugma bilan bosing.</p>
      </section>
      <SaveBar class="lg:col-span-2" :dirty="dirty" :saving="saving" @save="save" @reset="reload" />
    </form>
  </AdminPage>
</template>
