<script setup lang="ts">
defineI18nRoute(false)
definePageMeta({ layout: 'admin', middleware: 'admin' })
useHead({ title: 'Telegram' })

interface Tg { mode: string; botUsername?: string; lastPreviewAt?: string; lastBotUpdateAt?: string; lastPostAt?: string; lastError?: string; lastErrorAt?: string; channel: string; pollSeconds: number; hasToken: boolean }
const { api, notify } = useAdmin()
const { data, refresh } = await useAsyncData('admin-tg', async () => (await api<{ telegram: Tg; fromTelegram: number }>('/api/admin/stats')))
const tg = computed(() => data.value?.telegram)
const busy = ref('')
const limit = ref(50)
async function run(kind: 'sync' | 'backfill') {
  busy.value = kind
  try {
    const r = await api<{ created: number }>(`/api/admin/telegram/${kind}`, { method: 'POST', body: kind === 'backfill' ? { limit: limit.value } : undefined })
    notify(r.created ? `${r.created} ta yangi post qo'shildi` : 'Yangi post topilmadi')
    refresh()
  } finally {
    busy.value = ''
  }
}
const instant = computed(() => tg.value?.mode === 'bot-polling' || tg.value?.mode === 'bot-webhook')
</script>

<template>
  <AdminPage title="Telegram integratsiyasi" lead="Kanalga qo'yilgan har bir post saytning “Yangiliklar” va “E'lonlar” bo'limlariga avtomatik joylanadi">
    <div v-if="tg" class="grid gap-6 lg:grid-cols-[1fr_1fr]">
      <section class="adm-card p-6">
        <h2 class="font-sans text-lg font-semibold">Holat</h2>
        <div class="mt-4 flex items-center gap-3 rounded-btn p-4" :class="instant ? 'bg-green-600/10' : 'bg-ink-700'">
          <Icon :name="instant ? 'check' : 'clock'" :size="22" :class="instant ? 'text-green-600' : 'text-accent'" />
          <div>
            <p class="font-semibold">{{ instant ? 'Darhol (bot orqali)' : `Har ${tg.pollSeconds} soniyada (ochiq sahifa)` }}</p>
            <p class="text-sm text-txt-300">{{ instant ? `@${tg.botUsername} kanal postlarini real vaqtda qabul qilmoqda` : 'Bot ulanmagan — postlar biroz kechikish bilan keladi' }}</p>
          </div>
        </div>
        <dl class="mt-4 space-y-2 text-sm">
          <div class="flex justify-between gap-4"><dt class="text-txt-300">Kanal</dt><dd><a :href="`https://t.me/${tg.channel}`" target="_blank" class="text-accent hover:underline">@{{ tg.channel }}</a></dd></div>
          <div class="flex justify-between gap-4"><dt class="text-txt-300">Telegram'dan kelgan postlar</dt><dd>{{ data?.fromTelegram }}</dd></div>
          <div class="flex justify-between gap-4"><dt class="text-txt-300">Ochiq sahifa tekshiruvi</dt><dd>{{ fmtDateTime(tg.lastPreviewAt) }}</dd></div>
          <div class="flex justify-between gap-4"><dt class="text-txt-300">Botdan oxirgi xabar</dt><dd>{{ fmtDateTime(tg.lastBotUpdateAt) }}</dd></div>
          <div class="flex justify-between gap-4"><dt class="text-txt-300">Oxirgi yangi post</dt><dd>{{ fmtDateTime(tg.lastPostAt) }}</dd></div>
        </dl>
        <p v-if="tg.lastError" class="mt-4 rounded-btn border border-[#b3261e] p-3 text-xs text-[#e5534b]">Oxirgi xato ({{ fmtDateTime(tg.lastErrorAt) }}): {{ tg.lastError }}</p>
        <div class="mt-5 flex flex-wrap gap-2">
          <button type="button" class="adm-btn adm-btn-primary" :disabled="!!busy" @click="run('sync')">{{ busy === 'sync' ? 'Tekshirilmoqda…' : 'Hozir tekshirish' }}</button>
          <div class="flex items-center gap-2">
            <input v-model.number="limit" type="number" min="1" max="300" class="adm-input !w-24" aria-label="Postlar soni">
            <button type="button" class="adm-btn" :disabled="!!busy" @click="run('backfill')">{{ busy === 'backfill' ? 'Import…' : 'Eski postlarni import qilish' }}</button>
          </div>
        </div>
      </section>

      <section class="adm-card p-6 text-[15px] leading-relaxed">
        <h2 class="font-sans text-lg font-semibold">Postlar soniyalar ichida tushishi uchun</h2>
        <ol class="mt-3 list-decimal space-y-2 pl-5 text-txt-200">
          <li><a href="https://t.me/BotFather" target="_blank" class="text-accent underline">@BotFather</a> orqali bot yarating va tokenni oling.</li>
          <li>Botni <b>@{{ tg.channel }}</b> kanaliga <b>administrator</b> qilib qo'shing (faqat “xabarlarni ko'rish” huquqi yetarli).</li>
          <li>Serverdagi <code class="rounded bg-ink-900 px-1.5">.env</code> fayliga yozing va saytni qayta ishga tushiring:
            <pre class="mt-2 overflow-x-auto rounded-btn bg-ink-900 p-3 text-xs">TELEGRAM_BOT_TOKEN=123456:ABC...
# Domen bo'lsa (tavsiya etiladi):
TELEGRAM_WEBHOOK_URL=https://samlitsey-iiv.uz/api/telegram/webhook
TELEGRAM_WEBHOOK_SECRET=uzun-tasodifiy-satr</pre>
          </li>
        </ol>
        <p class="mt-3 text-sm text-txt-300">Webhook bo'lmasa bot “long-polling” rejimida ishlaydi — u ham darhol. Bot bo'lmasa ham kanalning ochiq sahifasi muntazam tekshiriladi.</p>
        <p class="mt-3 text-sm text-txt-300">Kategoriya heshteg yoki kalit so'zlar bo'yicha aniqlanadi: <code>#elon</code> → E'lonlar, <code>#sport</code> → Sport, <code>#talim</code> → Ta'lim, <code>#tadbir</code> → Tadbirlar.</p>
      </section>
    </div>
  </AdminPage>
</template>
