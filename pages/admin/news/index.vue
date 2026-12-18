<script setup lang="ts">
import type { NewsCard } from '~/composables/useData'
defineI18nRoute(false)
definePageMeta({ layout: 'admin', middleware: 'admin' })
useHead({ title: 'Yangiliklar' })

type Row = NewsCard & { status: string; edited: boolean; source: string | null }
const { api, notify } = useAdmin()
const f = reactive({ status: '', cat: '', q: '' })
const q = refDebounced(toRef(f, 'q'), 300)
const page = ref(0)
const LIMIT = 20
const { data, refresh, pending } = await useAsyncData(
  'admin-news',
  () => api<{ total: number; items: Row[] }>('/api/admin/news', { query: { status: f.status || undefined, cat: f.cat || undefined, q: q.value || undefined, limit: LIMIT, offset: page.value * LIMIT } }),
  { watch: [() => f.status, () => f.cat, q, page] },
)
watch([() => f.status, () => f.cat, q], () => (page.value = 0))

async function patch(n: Row, body: Record<string, unknown>, msg: string) {
  await api(`/api/admin/news/${n.id}`, { method: 'PATCH', body })
  notify(msg)
  refresh()
}
const toDelete = ref<Row | null>(null)
const confirmOpen = computed({ get: () => !!toDelete.value, set: (v) => !v && (toDelete.value = null) })
async function remove() {
  if (!toDelete.value) return
  await api(`/api/admin/news/${toDelete.value.id}`, { method: 'DELETE' })
  notify('Yangilik o\'chirildi')
  toDelete.value = null
  refresh()
}
const pages = computed(() => Math.ceil((data.value?.total ?? 0) / LIMIT))
</script>

<template>
  <AdminPage title="Yangiliklar" lead="Telegram kanaldan avtomatik keladi; shu yerda tahrirlash, yashirish yoki qo'lda qo'shish mumkin.">
    <template #actions>
      <NuxtLink to="/admin/news/new" class="adm-btn adm-btn-primary"><Icon name="file" :size="16" />Yangi yangilik</NuxtLink>
    </template>

    <div class="adm-card mb-4 grid gap-3 p-4 sm:grid-cols-[1fr_180px_180px]">
      <input v-model="f.q" type="search" class="adm-input" placeholder="Sarlavha yoki matn bo'yicha qidirish" aria-label="Qidirish">
      <select v-model="f.cat" class="adm-input" aria-label="Kategoriya">
        <option value="">Barcha kategoriyalar</option>
        <option v-for="(l, k) in NEWS_CAT_LABEL" :key="k" :value="k">{{ l }}</option>
      </select>
      <select v-model="f.status" class="adm-input" aria-label="Holat">
        <option value="">Barcha holatlar</option>
        <option value="published">Chop etilgan</option>
        <option value="hidden">Yashirilgan</option>
      </select>
    </div>

    <div class="adm-card overflow-x-auto" :aria-busy="pending">
      <table class="w-full min-w-[820px]">
        <thead>
          <tr><th class="adm-th">Yangilik</th><th class="adm-th">Kategoriya</th><th class="adm-th">Sana</th><th class="adm-th">Holat</th><th class="adm-th text-right">Amallar</th></tr>
        </thead>
        <tbody>
          <tr v-for="n in data?.items" :key="n.id" :class="n.status === 'hidden' ? 'opacity-60' : ''">
            <td class="adm-td">
              <div class="flex items-center gap-3">
                <span class="h-12 w-16 shrink-0 overflow-hidden rounded bg-ink-700"><NewsCover :src="n.thumb" :cat="n.cat" :width="128" :height="96" /></span>
                <div class="min-w-0">
                  <NuxtLink :to="`/admin/news/${n.id}`" class="line-clamp-2 font-medium hover:text-accent">
                    <Icon v-if="n.pinned" name="pin" :size="13" class="mr-1 inline text-accent" />{{ n.title }}
                  </NuxtLink>
                  <p class="mt-0.5 flex gap-2 text-xs text-txt-300">
                    <span v-if="n.tgId" class="inline-flex items-center gap-1"><Icon name="telegram" :size="11" />#{{ n.tgId }}</span>
                    <span v-else>qo'lda qo'shilgan</span>
                    <span v-if="n.edited && n.tgId">· tahrirlangan</span>
                    <span><Icon name="eye" :size="11" class="inline" /> {{ n.views }}</span>
                  </p>
                </div>
              </div>
            </td>
            <td class="adm-td whitespace-nowrap">{{ NEWS_CAT_LABEL[n.cat] }}</td>
            <td class="adm-td whitespace-nowrap text-sm">{{ fmtDateTime(n.date) }}</td>
            <td class="adm-td">
              <span class="inline-flex rounded-chip px-2.5 py-0.5 text-xs font-semibold" :class="n.status === 'published' ? 'bg-green-600/15 text-green-600' : 'bg-ink-600 text-txt-300'">
                {{ n.status === 'published' ? 'Chop etilgan' : 'Yashirilgan' }}
              </span>
            </td>
            <td class="adm-td">
              <div class="flex justify-end gap-1.5">
                <a :href="`/news/${n.slug}`" target="_blank" class="adm-btn !h-9 !px-2.5" title="Saytda ko'rish" aria-label="Saytda ko'rish"><Icon name="external" :size="15" /></a>
                <button type="button" class="adm-btn !h-9 !px-2.5" :title="n.pinned ? 'Qadashni olib tashlash' : 'Yuqoriga qadash'" :aria-label="n.pinned ? 'Qadashni olib tashlash' : 'Yuqoriga qadash'" @click="patch(n, { pinned: !n.pinned }, n.pinned ? 'Qadash olib tashlandi' : 'Yuqoriga qadaldi')">
                  <Icon name="pin" :size="15" :class="n.pinned ? 'text-accent' : ''" />
                </button>
                <button type="button" class="adm-btn !h-9 !px-2.5" :title="n.status === 'published' ? 'Yashirish' : 'Chop etish'" :aria-label="n.status === 'published' ? 'Yashirish' : 'Chop etish'" @click="patch(n, { status: n.status === 'published' ? 'hidden' : 'published' }, n.status === 'published' ? 'Yashirildi' : 'Chop etildi')">
                  <Icon :name="n.status === 'published' ? 'eye' : 'check'" :size="15" />
                </button>
                <NuxtLink :to="`/admin/news/${n.id}`" class="adm-btn !h-9 !px-3">Tahrirlash</NuxtLink>
                <button type="button" class="adm-btn adm-btn-danger !h-9 !px-2.5" title="O'chirish" aria-label="O'chirish" @click="toDelete = n"><Icon name="close" :size="15" /></button>
              </div>
            </td>
          </tr>
          <tr v-if="!data?.items.length"><td colspan="5" class="adm-td py-10 text-center text-txt-300">Yangilik topilmadi</td></tr>
        </tbody>
      </table>
    </div>
    <div v-if="pages > 1" class="mt-4 flex items-center justify-between text-sm text-txt-300">
      <span>Jami: {{ data?.total }}</span>
      <div class="flex gap-2">
        <button type="button" class="adm-btn" :disabled="page === 0" @click="page--">← Oldingi</button>
        <span class="inline-flex items-center px-2">{{ page + 1 }} / {{ pages }}</span>
        <button type="button" class="adm-btn" :disabled="page >= pages - 1" @click="page++">Keyingi →</button>
      </div>
    </div>

    <AdminConfirm
      v-model="confirmOpen"
      title="Yangilikni o'chirish"
      :text="toDelete?.tgId ? 'Telegram\'dan kelgan post saytdan olib tashlanadi va qayta import qilinmaydi.' : 'Yangilik va uning rasmlari butunlay o\'chiriladi.'"
      ok-label="O'chirish"
      @ok="remove"
    />
  </AdminPage>
</template>
