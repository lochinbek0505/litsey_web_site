<script setup lang="ts">
import type { GalleryImage, NewsItem } from '~/composables/useData'
defineI18nRoute(false)
definePageMeta({ layout: 'admin', middleware: 'admin' })

const route = useRoute()
const isNew = route.params.id === 'new'
useHead({ title: isNew ? 'Yangi yangilik' : 'Tahrirlash' })
const { api, upload, notify } = useAdmin()

const toLocalInput = (iso: string) => {
  const d = new Date(iso)
  const p = (n: number) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}T${p(d.getHours())}:${p(d.getMinutes())}`
}
const form = reactive({
  title: '',
  cat: 'events',
  date: toLocalInput(new Date().toISOString()),
  status: 'published',
  pinned: false,
  excerpt: '',
  body: '',
  gallery: [] as GalleryImage[],
  img: '' as string,
  slug: '',
  tgId: null as number | null,
  source: null as string | null,
})
if (!isNew) {
  const n = await api<NewsItem & { status: string }>(`/api/admin/news/${route.params.id}`)
  Object.assign(form, {
    title: n.title,
    cat: n.cat,
    date: toLocalInput(n.date),
    status: n.status,
    pinned: n.pinned,
    excerpt: n.excerpt,
    body: n.body.join('\n\n'),
    gallery: n.gallery,
    img: n.img ?? '',
    slug: n.slug,
    tgId: n.tgId,
    source: n.source,
  })
}

const uploading = ref(false)
async function onFiles(e: Event) {
  const files = (e.target as HTMLInputElement).files
  if (!files?.length) return
  uploading.value = true
  try {
    const r = await upload<{ images: GalleryImage[] }>('image', files)
    form.gallery.push(...r.images)
    if (!form.img) form.img = r.images.find((g) => !g.doc)?.src ?? r.images[0]?.src ?? ''
    notify(`${r.images.length} ta rasm yuklandi`)
  } finally {
    uploading.value = false
    ;(e.target as HTMLInputElement).value = ''
  }
}
function removeImg(i: number) {
  const [g] = form.gallery.splice(i, 1)
  if (g?.src === form.img) form.img = form.gallery[0]?.src ?? ''
}
function move(i: number, d: number) {
  const j = i + d
  if (j < 0 || j >= form.gallery.length) return
  const [g] = form.gallery.splice(i, 1)
  form.gallery.splice(j, 0, g!)
}

const saving = ref(false)
async function save() {
  saving.value = true
  try {
    const body = {
      title: form.title,
      cat: form.cat,
      date: new Date(form.date).toISOString(),
      status: form.status,
      pinned: form.pinned,
      excerpt: form.excerpt,
      body: form.body.split(/\n\s*\n|\n/).map((s) => s.trim()).filter(Boolean),
      gallery: form.gallery,
      img: form.img,
    }
    if (isNew) {
      const r = await api<{ id: number }>('/api/admin/news', { method: 'POST', body })
      notify('Yangilik qo\'shildi')
      await navigateTo(`/admin/news/${r.id}`, { replace: true })
    } else {
      await api(`/api/admin/news/${route.params.id}`, { method: 'PATCH', body })
      notify('Saqlandi')
    }
  } finally {
    saving.value = false
  }
}
</script>

<template>
  <AdminPage :title="isNew ? 'Yangi yangilik' : 'Yangilikni tahrirlash'">
    <template #actions>
      <NuxtLink to="/admin/news" class="adm-btn"><Icon name="arrow-left" :size="15" />Ro'yxat</NuxtLink>
      <a v-if="!isNew && form.slug" :href="`/news/${form.slug}`" target="_blank" class="adm-btn"><Icon name="external" :size="15" />Saytda ko'rish</a>
    </template>

    <p v-if="form.tgId" class="mb-4 flex items-start gap-2 rounded-btn border border-ink-500 p-3 text-sm text-txt-300">
      <Icon name="telegram" :size="16" class="mt-0.5 shrink-0 text-accent" />
      <span>Bu post Telegram'dan kelgan (<a :href="form.source ?? '#'" target="_blank" class="text-accent underline">#{{ form.tgId }}</a>). Saqlaganingizdan so'ng kanaldagi o'zgarishlar bu postning matnini qayta yozmaydi.</span>
    </p>

    <form class="grid gap-6 lg:grid-cols-[1fr_320px]" @submit.prevent="save">
      <div class="adm-card space-y-5 p-6">
        <div>
          <label class="adm-label" for="n-title">Sarlavha *</label>
          <input id="n-title" v-model="form.title" class="adm-input" required minlength="5" maxlength="160">
        </div>
        <div>
          <label class="adm-label" for="n-ex">Qisqa matn (kartalarda ko'rinadi)</label>
          <textarea id="n-ex" v-model="form.excerpt" class="adm-input" rows="2" maxlength="300" />
        </div>
        <div>
          <label class="adm-label" for="n-body">Asosiy matn <span class="font-normal text-txt-300">— har bir xatboshi yangi qatordan</span></label>
          <textarea id="n-body" v-model="form.body" class="adm-input font-mono text-sm" rows="14" />
        </div>

        <div>
          <div class="mb-2 flex items-center justify-between">
            <span class="adm-label !mb-0">Rasmlar ({{ form.gallery.length }})</span>
            <label class="adm-btn cursor-pointer" :class="uploading ? 'opacity-60' : ''">
              <Icon name="image" :size="15" />{{ uploading ? 'Yuklanmoqda…' : 'Rasm qo\'shish' }}
              <input type="file" accept="image/*" multiple class="sr-only" :disabled="uploading" @change="onFiles">
            </label>
          </div>
          <p class="mb-3 text-xs text-txt-300">Muqova uchun rasmni tanlang. Hujjat skanlari (sertifikat, diplom) avtomatik belgilanadi va galereyaga chiqmaydi.</p>
          <ul v-if="form.gallery.length" class="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
            <li v-for="(g, i) in form.gallery" :key="g.src" class="group relative overflow-hidden rounded-btn border-2" :class="form.img === g.src ? 'border-gold-500' : 'border-transparent'">
              <button type="button" class="block aspect-[4/3] w-full" :aria-label="`${i + 1}-rasmni muqova qilish`" @click="form.img = g.src">
                <SmartImg :src="g.thumb" alt="" width="300" height="225" class="h-full w-full object-cover" />
              </button>
              <span v-if="form.img === g.src" class="absolute left-1.5 top-1.5 rounded-chip bg-gold-500 px-2 py-0.5 text-[11px] font-semibold text-ink-950">Muqova</span>
              <span v-if="g.doc" class="absolute bottom-1.5 left-1.5 rounded-chip bg-ink-950/80 px-2 py-0.5 text-[11px] text-white">hujjat</span>
              <div class="absolute right-1.5 top-1.5 flex gap-1 opacity-0 transition-opacity group-focus-within:opacity-100 group-hover:opacity-100">
                <button type="button" class="inline-flex h-7 w-7 items-center justify-center rounded bg-ink-950/80 text-white" aria-label="Chapga" @click="move(i, -1)"><Icon name="arrow-left" :size="13" /></button>
                <button type="button" class="inline-flex h-7 w-7 items-center justify-center rounded bg-ink-950/80 text-white" aria-label="O'ngga" @click="move(i, 1)"><Icon name="arrow-right" :size="13" /></button>
                <button type="button" class="inline-flex h-7 w-7 items-center justify-center rounded bg-[#b3261e] text-white" aria-label="Olib tashlash" @click="removeImg(i)"><Icon name="close" :size="13" /></button>
              </div>
            </li>
          </ul>
          <p v-else class="rounded-btn border border-dashed border-ink-500 p-6 text-center text-sm text-txt-300">Rasm yo'q — e'lon sifatida maxsus muqova bilan chiqadi.</p>
        </div>
      </div>

      <aside class="space-y-4 lg:sticky lg:top-24 lg:self-start">
        <div class="adm-card space-y-4 p-5">
          <div>
            <label class="adm-label" for="n-cat">Kategoriya</label>
            <select id="n-cat" v-model="form.cat" class="adm-input">
              <option v-for="(l, k) in NEWS_CAT_LABEL" :key="k" :value="k">{{ l }}</option>
            </select>
          </div>
          <div>
            <label class="adm-label" for="n-date">Sana va vaqt</label>
            <input id="n-date" v-model="form.date" type="datetime-local" class="adm-input" required>
          </div>
          <div>
            <label class="adm-label" for="n-st">Holat</label>
            <select id="n-st" v-model="form.status" class="adm-input">
              <option value="published">Chop etilgan</option>
              <option value="hidden">Yashirilgan</option>
            </select>
          </div>
          <label class="flex items-center gap-2 text-[15px]"><input v-model="form.pinned" type="checkbox" class="h-4 w-4 accent-gold-500">Yuqoriga qadash</label>
        </div>
        <button type="submit" class="adm-btn adm-btn-primary h-12 w-full" :disabled="saving || uploading">{{ saving ? 'Saqlanmoqda…' : isNew ? 'Chop etish' : 'Saqlash' }}</button>
      </aside>
    </form>
  </AdminPage>
</template>
