<script setup lang="ts">
defineI18nRoute(false)
definePageMeta({ layout: 'admin', middleware: 'admin' })
useHead({ title: 'Bitiruvchilar va g\'oliblar' })

type L = Record<string, string>
interface Grad { id: number; name: string; year: number; tag: L; path: L; quote: L; ach: L[]; img?: string }
const { upload } = useAdmin()
const { data, dirty, saving, save, reload } = await useContentEditor<Grad[]>('pride')
const openId = ref<number | null>(data.value[0]?.id ?? null)

function add() {
  const id = Math.max(0, ...data.value.map((g) => g.id)) + 1
  data.value.push({ id, name: '', year: new Date().getFullYear(), tag: {}, path: {}, quote: {}, ach: [{}] })
  openId.value = id
}
const uploading = ref<number | null>(null)
async function onPhoto(g: Grad, e: Event) {
  const f = (e.target as HTMLInputElement).files
  if (!f?.length) return
  uploading.value = g.id
  try {
    g.img = (await upload<{ url: string }>('pride', f)).url
  } finally {
    uploading.value = null
  }
}
</script>

<template>
  <AdminPage title="Bitiruvchilar va g'oliblar" lead="Bosh sahifadagi “Faxrimiz” bo'limi. Ism va foto faqat shaxsning (voyaga yetmagan bo'lsa — ota-onasining) roziligi bilan joylansin.">
    <template #actions>
      <button type="button" class="adm-btn adm-btn-primary" @click="add">+ Bitiruvchi qo'shish</button>
    </template>
    <ul class="space-y-3">
      <li v-for="(g, i) in data" :key="g.id" class="adm-card overflow-hidden">
        <div class="flex items-center gap-3 p-3 pr-4">
          <button type="button" class="flex min-w-0 flex-1 items-center gap-3 text-left" :aria-expanded="openId === g.id" @click="openId = openId === g.id ? null : g.id">
            <span class="inline-flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-full bg-ink-700 font-serif text-accent">
              <SmartImg v-if="g.img" :src="g.img" alt="" width="48" height="48" class="h-full w-full object-cover" />
              <template v-else>{{ initials(g.name || '?') }}</template>
            </span>
            <span class="min-w-0"><span class="block font-semibold">{{ g.name || 'Yangi bitiruvchi' }}</span><span class="text-sm text-txt-300">{{ g.tag.uz }} · {{ g.year }}</span></span>
          </button>
          <button type="button" class="adm-btn !px-2.5" aria-label="Yuqoriga" @click="moveItem(data, i, -1)"><Icon name="arrow-left" :size="14" class="rotate-90" /></button>
          <button type="button" class="adm-btn !px-2.5" aria-label="Pastga" @click="moveItem(data, i, 1)"><Icon name="arrow-right" :size="14" class="rotate-90" /></button>
          <button type="button" class="adm-btn adm-btn-danger !px-2.5" aria-label="O'chirish" @click="data.splice(i, 1)"><Icon name="close" :size="14" /></button>
        </div>
        <div v-if="openId === g.id" class="grid gap-6 border-t border-ink-600 p-5 md:grid-cols-[180px_1fr]">
          <div>
            <div class="aspect-[220/260] overflow-hidden rounded-card bg-ink-700">
              <SmartImg v-if="g.img" :src="g.img" alt="" width="220" height="260" class="h-full w-full object-cover" />
              <div v-else class="flex h-full items-center justify-center font-serif text-5xl text-accent">{{ initials(g.name || '?') }}</div>
            </div>
            <label class="adm-btn mt-2 w-full cursor-pointer">{{ uploading === g.id ? 'Yuklanmoqda…' : 'Foto yuklash' }}<input type="file" accept="image/*" class="sr-only" @change="onPhoto(g, $event)"></label>
            <button v-if="g.img" type="button" class="adm-btn mt-2 w-full" @click="g.img = undefined">Fotoni olib tashlash</button>
          </div>
          <div class="space-y-4">
            <div class="grid gap-4 sm:grid-cols-[1fr_140px]">
              <div><label class="adm-label" :for="`g-n-${g.id}`">Ism familiya *</label><input :id="`g-n-${g.id}`" v-model="g.name" class="adm-input" required></div>
              <div><label class="adm-label" :for="`g-y-${g.id}`">Bitirgan yili</label><input :id="`g-y-${g.id}`" v-model.number="g.year" type="number" class="adm-input"></div>
            </div>
            <LocalizedInput v-model="g.tag" label="Teg (masalan: Olimpiada g'olibi)" />
            <LocalizedInput v-model="g.path" label="Yo'li (Litsey → … → …)" />
            <LocalizedInput v-model="g.quote" label="Iqtibos" textarea />
            <div>
              <div class="mb-2 flex items-center justify-between"><span class="adm-label !mb-0">Yutuqlari</span><button type="button" class="adm-btn !h-8" :disabled="g.ach.length >= 6" @click="g.ach.push({})">+ Yutuq</button></div>
              <div v-for="(a, ai) in g.ach" :key="ai" class="mb-3 flex gap-2">
                <LocalizedInput v-model="g.ach[ai]!" :label="`${ai + 1}-yutuq`" class="flex-1" />
                <button type="button" class="adm-btn adm-btn-danger mt-7 !px-2.5" aria-label="Yutuqni o'chirish" @click="g.ach.splice(ai, 1)"><Icon name="close" :size="14" /></button>
              </div>
            </div>
          </div>
        </div>
      </li>
    </ul>
    <SaveBar :dirty="dirty" :saving="saving" @save="save" @reset="reload" />
  </AdminPage>
</template>
