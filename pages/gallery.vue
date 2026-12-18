<script setup lang="ts">
import type { NewsCat, GalleryItem } from '~/composables/useData'
const { t } = useI18n()
const { tx } = useLocalized()
useSeoMeta({ title: () => t('gallery.seoTitle'), ogTitle: () => t('gallery.title'), description: () => t('gallery.lead') })

const cat = ref<'all' | NewsCat>('all')
const PAGE = 24
const shown = ref(PAGE)
const { data: gallery } = await useFetch<GalleryItem[]>('/api/public/gallery', { default: () => [] })
const filtered = computed(() => (cat.value === 'all' ? gallery.value : gallery.value.filter((g) => g.cat === cat.value)))
const visible = computed(() => filtered.value.slice(0, shown.value))
const images = computed(() =>
  filtered.value.map((g) => ({ src: g.src, alt: tx(g.alt), w: g.w, h: g.h, caption: tx(g.alt), link: `/news/${g.newsSlug}` })),
)
const lightbox = ref<number | null>(null)
watch(cat, () => (shown.value = PAGE))
</script>

<template>
  <div>
    <PageHero :kicker="t('gallery.kicker')" :title="t('gallery.title')" :lead="t('gallery.lead')" :crumb="t('nav.gallery')" />
    <section class="bg-ink-900 py-14 md:py-20">
      <div class="container-x">
        <NewsFilter v-model="cat" />
        <ul v-if="visible.length" class="mt-10 columns-2 gap-3 sm:gap-4 md:columns-3 lg:columns-4">
          <li v-for="(g, i) in visible" :key="g.id" class="mb-3 break-inside-avoid sm:mb-4">
            <button type="button" class="zoom lift block w-full overflow-hidden rounded-[12px] bg-ink-700" :aria-label="`${t('gallery.open')}: ${tx(g.alt)}`" @click="lightbox = i">
              <SmartImg :src="g.thumb" :alt="tx(g.alt)" width="600" :height="Math.round((600 * g.h) / g.w)" class="block h-auto w-full" />
            </button>
          </li>
        </ul>
        <p v-else class="mt-14 text-center text-lg text-txt-300" role="status">{{ t('gallery.empty') }}</p>
        <div v-if="filtered.length > shown" class="mt-12 flex justify-center">
          <BaseButton variant="outline" size="lg" @click="shown += PAGE">{{ t('news.loadMore') }}</BaseButton>
        </div>
      </div>
    </section>
    <Lightbox v-model="lightbox" :images="images" />
  </div>
</template>
