<script setup lang="ts">
import type { NewsCard } from '~/composables/useData'
defineI18nRoute(false)
definePageMeta({ layout: 'admin', middleware: 'admin' })
useHead({ title: 'Boshqaruv paneli' })

interface Stats {
  news: number
  hidden: number
  fromTelegram: number
  newMessages: number
  messages: number
  newTypos: number
  staff: number
  documents: number
  telegram: { mode: string; botUsername?: string; lastPreviewAt?: string; lastBotUpdateAt?: string; lastPostAt?: string; lastError?: string; channel: string; pollSeconds: number; hasToken: boolean }
  recent: (NewsCard & { status?: string })[]
}
const { api, notify } = useAdmin()
const { data, refresh } = await useAsyncData('admin-stats', () => api<Stats>('/api/admin/stats'))
const syncing = ref(false)
async function sync() {
  syncing.value = true
  try {
    const r = await api<{ checked: number; created: number }>('/api/admin/telegram/sync', { method: 'POST' })
    notify(r.created ? `${r.created} ta yangi post qo'shildi` : 'Yangi post yo\'q — hammasi saytda')
    await refresh()
  } finally {
    syncing.value = false
  }
}
const MODE: Record<string, string> = { 'bot-webhook': 'Bot (webhook) — darhol', 'bot-polling': 'Bot (long-polling) — darhol', preview: 'Ochiq sahifa — har {s} soniyada' }
const cards = computed(() =>
  data.value
    ? [
        { label: 'Chop etilgan yangiliklar', value: data.value.news, to: '/admin/news', icon: 'file', hint: `${data.value.fromTelegram} tasi Telegram'dan` },
        { label: 'Yangi murojaatlar', value: data.value.newMessages, to: '/admin/messages', icon: 'mail', hint: `jami ${data.value.messages}`, alert: data.value.newMessages > 0 },
        { label: 'Xato xabarlari', value: data.value.newTypos, to: '/admin/typos', icon: 'eye', hint: 'yangi', alert: data.value.newTypos > 0 },
        { label: 'Xodimlar / hujjatlar', value: `${data.value.staff} / ${data.value.documents}`, to: '/admin/staff', icon: 'users', hint: '' },
      ]
    : [],
)
</script>

<template>
  <AdminPage title="Boshqaruv paneli" lead="Sayt holati va so'nggi faoliyat">
    <template #actions>
      <NuxtLink to="/admin/news/new" class="adm-btn adm-btn-primary"><Icon name="file" :size="16" />Yangilik qo'shish</NuxtLink>
    </template>
    <div v-if="data" class="space-y-6">
      <div class="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <NuxtLink v-for="c in cards" :key="c.label" :to="c.to" class="adm-card group p-5 transition-colors hover:border-gold-500">
          <div class="flex items-center justify-between">
            <span class="text-sm text-txt-300">{{ c.label }}</span>
            <Icon :name="c.icon" :size="18" :class="c.alert ? 'text-accent' : 'text-txt-400'" />
          </div>
          <p class="mt-2 font-serif text-3xl text-txt">{{ c.value }}</p>
          <p class="text-xs text-txt-300">{{ c.hint }}</p>
        </NuxtLink>
      </div>

      <div class="grid gap-6 lg:grid-cols-[1fr_1.3fr]">
        <section class="adm-card p-6">
          <div class="flex items-center justify-between">
            <h2 class="flex items-center gap-2 font-sans text-lg font-semibold"><Icon name="telegram" class="text-accent" />Telegram sinxroni</h2>
            <span class="inline-flex items-center gap-2 text-xs font-semibold" :class="data.telegram.lastError && !data.telegram.lastPreviewAt ? 'text-[#e5534b]' : 'text-green-600'">
              <span class="h-2 w-2 rounded-full" :class="data.telegram.lastError && !data.telegram.lastPreviewAt ? 'bg-[#e5534b]' : 'bg-green-600'" />faol
            </span>
          </div>
          <dl class="mt-4 space-y-2 text-sm">
            <div class="flex justify-between gap-4"><dt class="text-txt-300">Kanal</dt><dd><a :href="`https://t.me/${data.telegram.channel}`" target="_blank" class="text-accent hover:underline">@{{ data.telegram.channel }}</a></dd></div>
            <div class="flex justify-between gap-4"><dt class="text-txt-300">Rejim</dt><dd class="text-right">{{ (MODE[data.telegram.mode] ?? data.telegram.mode).replace('{s}', String(data.telegram.pollSeconds)) }}</dd></div>
            <div class="flex justify-between gap-4"><dt class="text-txt-300">Oxirgi tekshiruv</dt><dd>{{ fmtDateTime(data.telegram.lastPreviewAt) }}</dd></div>
            <div class="flex justify-between gap-4"><dt class="text-txt-300">Oxirgi yangi post</dt><dd>{{ fmtDateTime(data.telegram.lastPostAt) }}</dd></div>
          </dl>
          <p v-if="!data.telegram.hasToken" class="mt-4 rounded-btn border border-ink-500 p-3 text-xs text-txt-300">
            Postlar soniyalar ichida tushishi uchun bot ulang — <NuxtLink to="/admin/telegram" class="text-accent underline">ko'rsatma</NuxtLink>.
          </p>
          <button type="button" class="adm-btn mt-4 w-full" :disabled="syncing" @click="sync"><Icon name="globe" :size="15" />{{ syncing ? 'Tekshirilmoqda…' : 'Hozir tekshirish' }}</button>
        </section>

        <section class="adm-card p-6">
          <div class="flex items-center justify-between">
            <h2 class="font-sans text-lg font-semibold">So'nggi yangiliklar</h2>
            <NuxtLink to="/admin/news" class="text-sm text-accent hover:underline">Hammasi →</NuxtLink>
          </div>
          <ul class="mt-3 divide-y divide-ink-600">
            <li v-for="n in data.recent" :key="n.id" class="flex items-center gap-3 py-2.5">
              <span class="h-10 w-14 shrink-0 overflow-hidden rounded bg-ink-700"><NewsCover :src="n.thumb" :cat="n.cat" :width="112" :height="80" /></span>
              <NuxtLink :to="`/admin/news/${n.id}`" class="line-clamp-1 flex-1 text-[15px] hover:text-accent">{{ n.title }}</NuxtLink>
              <span class="shrink-0 text-xs text-txt-300">{{ fmtDateTime(n.date) }}</span>
            </li>
          </ul>
        </section>
      </div>
    </div>
  </AdminPage>
</template>
