<script setup lang="ts">
defineI18nRoute(false)
definePageMeta({ layout: 'admin', middleware: 'admin' })
useHead({ title: 'Matnlar' })

type Lang = 'uz' | 'ru' | 'en'
type Tree = Record<string, unknown>
const LANGS: Lang[] = ['uz', 'ru', 'en']
const SECTIONS: Record<string, string> = {
  home: 'Bosh sahifa — hero, statistika',
  aw: 'Bosh sahifa — qabul paneli',
  ticker: 'Bosh sahifa — yutuqlar lentasi',
  day: 'Bosh sahifa — kursant kuni',
  pride: 'Bosh sahifa — faxrimiz',
  partners: 'Bosh sahifa — hamkorlar',
  about: 'Litsey haqida — tarix, maqsad, tuzilma',
  education: "Ta'lim — yo'nalishlar, fanlar, kun tartibi",
  admission: 'Qabul — hujjatlar, bosqichlar, FAQ',
  form: 'Ariza namunasi',
  documents: 'Hujjatlar sahifasi',
  news: 'Yangiliklar',
  staff: 'Xodimlar',
  gallery: 'Galereya',
  library: 'Kutubxona',
  contact: 'Aloqa va forma',
  site: 'Sayt — nomi, manzil, ish vaqti, tavsif (SEO)',
  nav: 'Asosiy menyu',
  menu: 'Mega-menyu bo\'limlari',
  audience: 'Tezkor havolalar (topbar)',
  topbar: 'Topbar',
  footer: 'Footer',
  a11y: 'Maxsus imkoniyatlar',
  theme: 'Tema tugmasi',
  search: 'Qidiruv',
  live: 'Jonli bildirishnoma',
  typo: 'Xato haqida xabar',
  sitemap: 'Sayt xaritasi',
  error: 'Xato sahifasi (404)',
  common: 'Umumiy',
}

const { api, notify } = useAdmin()
const route = useRoute()
const router = useRouter()
const { data: src, refresh } = await useAsyncData('admin-texts', () => api<{ base: Record<Lang, Tree>; overrides: Record<Lang, Tree> }>('/api/admin/texts'))

const clone = <T,>(x: T): T => JSON.parse(JSON.stringify(x))
const blank = (tpl: unknown): unknown => (typeof tpl === 'string' ? '' : Array.isArray(tpl) ? [] : tpl && typeof tpl === 'object' ? Object.fromEntries(Object.entries(tpl).map(([a, b]) => [a, blank(b)])) : tpl)
// ru/en ro'yxatlarini o'zbekcha bilan bir xil uzunlikka keltiramiz
function align(uz: unknown, other: unknown): unknown {
  if (Array.isArray(uz)) {
    const o = Array.isArray(other) ? other : []
    return uz.map((u, i) => (i < o.length ? align(u, o[i]) : blank(u)))
  }
  if (uz && typeof uz === 'object') {
    const o = (other && typeof other === 'object' ? other : {}) as Tree
    return Object.fromEntries(Object.entries(uz).map(([k, v]) => [k, align(v, o[k])]))
  }
  return typeof other === 'string' ? other : ''
}

const section = ref(typeof route.query.s === 'string' && route.query.s in SECTIONS ? route.query.s : 'home')
const edit = ref<Record<Lang, Tree> | null>(null)
const saved = ref('')
function load() {
  if (!src.value) return
  const s = section.value
  const pick = (l: Lang) => clone((src.value!.overrides[l]?.[s] ?? src.value!.base[l][s]) as Tree)
  const uz = pick('uz')
  edit.value = { uz, ru: align(uz, pick('ru')) as Tree, en: align(uz, pick('en')) as Tree }
  saved.value = JSON.stringify(edit.value)
}
watch(section, (s) => {
  router.replace({ query: { s } })
  load()
}, { immediate: true })

const dirty = computed(() => !!edit.value && JSON.stringify(edit.value) !== saved.value)
const overridden = (s: string) => LANGS.some((l) => src.value?.overrides[l]?.[s] !== undefined)
const saving = ref(false)
async function save() {
  saving.value = true
  try {
    await api(`/api/admin/texts/${section.value}`, { method: 'PUT', body: edit.value! })
    await refresh()
    load()
    notify('Saqlandi — saytda darhol ko\'rinadi (kirill avtomatik)')
  } finally {
    saving.value = false
  }
}
const confirmReset = ref(false)
async function reset() {
  await api(`/api/admin/texts/${section.value}`, { method: 'DELETE' })
  await refresh()
  load()
  notify('Asl matnga qaytarildi')
}
onBeforeRouteLeave(() => (dirty.value ? window.confirm('Saqlanmagan o\'zgarishlar bor. Chiqasizmi?') : true))
</script>

<template>
  <AdminPage title="Matnlar" lead="Saytdagi barcha yozuvlar: sarlavhalar, tavsiflar, ro'yxatlar (tarix, maqsadlar, fanlar, FAQ…). O'zbek, rus va ingliz tilida; kirill — avtomatik.">
    <div class="grid gap-6 lg:grid-cols-[260px_1fr]">
      <nav class="adm-card max-h-[75vh] overflow-y-auto p-2 lg:sticky lg:top-24 lg:self-start" aria-label="Bo'limlar">
        <button
          v-for="(l, k) in SECTIONS"
          :key="k"
          type="button"
          class="flex w-full items-center justify-between gap-2 rounded-btn px-3 py-2 text-left text-sm transition-colors"
          :class="section === k ? 'bg-ink-700 font-semibold text-txt' : 'text-txt-200 hover:bg-ink-700/60'"
          @click="section = k"
        >
          {{ l }}
          <span v-if="overridden(k)" class="h-2 w-2 shrink-0 rounded-full bg-gold-500" title="O'zgartirilgan" />
        </button>
      </nav>
      <div class="min-w-0">
        <div class="mb-4 flex flex-wrap items-center justify-between gap-3">
          <h2 class="font-serif text-2xl">{{ SECTIONS[section] }}</h2>
          <button v-if="overridden(section)" type="button" class="adm-btn" @click="confirmReset = true">Asl matnga qaytarish</button>
        </div>
        <p class="mb-4 rounded-btn border border-ink-600 p-3 text-xs text-txt-300">
          <span class="font-mono text-accent">{n}</span> kabi belgilar o'rniga son yoki nom qo'yiladi — ularni o'chirmang. Ro'yxat elementi qo'shilsa, barcha tillarga qo'shiladi.
        </p>
        <TextNode v-if="edit" :key="section" :parents="{ uz: { root: edit.uz }, ru: { root: edit.ru }, en: { root: edit.en } }" k="root" label="" />
        <SaveBar :dirty="dirty" :saving="saving" @save="save" @reset="load" />
      </div>
    </div>
    <AdminConfirm v-model="confirmReset" title="Asl matnga qaytarish" text="Bu bo'limdagi barcha o'zgarishlar (3 tilda) bekor qilinadi." ok-label="Qaytarish" @ok="reset" />
  </AdminPage>
</template>
