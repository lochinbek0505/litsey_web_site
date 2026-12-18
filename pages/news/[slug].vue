<script setup lang="ts">
import type { NewsCard, NewsItem } from '~/composables/useData'
const route = useRoute()
const { t } = useI18n()
const { tx, locale } = useLocalized()
const localePath = useLocalePath()
const config = useRuntimeConfig()

const { data, error } = await useFetch<{ item: NewsItem; related: NewsCard[] }>(() => `/api/public/news/${route.params.slug}`, { key: `news-${route.params.slug}` })
if (error.value || !data.value) throw createError({ statusCode: 404, statusMessage: 'News not found', fatal: true })

const n = computed(() => data.value!.item)
const date = computed(() => formatDate(n.value.date, locale.value))
const related = computed(() => data.value!.related)
const images = computed(() =>
  (n.value.gallery ?? []).map((g, i) => ({ src: g.src, alt: `${tx(n.value.title)} — ${i + 1}`, w: g.w, h: g.h })),
)
const lightbox = ref<number | null>(null)
const pageUrl = computed(() => `${config.public.siteUrl}${route.path}`)

useSeoMeta({
  title: () => tx(n.value.title),
  ogTitle: () => tx(n.value.title),
  description: () => tx(n.value.excerpt),
  ogDescription: () => tx(n.value.excerpt),
  ogImage: () => `${config.public.siteUrl}${n.value.img ?? '/og.jpg'}`,
  ogType: 'article',
  articlePublishedTime: () => n.value.date,
})
useHead({
  script: [
    {
      type: 'application/ld+json',
      innerHTML: () =>
        JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'NewsArticle',
          headline: n.value.title,
          datePublished: n.value.date,
          image: [`${config.public.siteUrl}${n.value.img ?? '/og.jpg'}`],
          publisher: { '@type': 'Organization', name: 'IIV Samarqand akademik litseyi', logo: `${config.public.siteUrl}/logo.jpg` },
        }),
    },
  ],
})

const copied = ref(false)
async function copyLink() {
  try {
    await navigator.clipboard.writeText(pageUrl.value)
    copied.value = true
    setTimeout(() => (copied.value = false), 2000)
  } catch {
    /* clipboard ruxsati yo'q */
  }
}
</script>

<template>
  <article>
    <header class="bg-ink-800">
      <div class="container-x max-w-[920px] pb-10 pt-10">
        <nav aria-label="breadcrumb" class="mb-8 text-sm text-txt-300">
          <ol class="flex flex-wrap items-center gap-2">
            <li><NuxtLink :to="localePath('/')" class="hover:text-accent">{{ t('nav.home') }}</NuxtLink></li>
            <li aria-hidden="true">/</li>
            <li><NuxtLink :to="localePath('/news')" class="hover:text-accent">{{ t('nav.news') }}</NuxtLink></li>
          </ol>
        </nav>
        <div class="flex flex-wrap items-center gap-3 text-sm text-txt-300">
          <NuxtLink :to="localePath({ path: '/news', query: { cat: n.cat } })"><Chip as="span" active size="sm">{{ t(`news.cats.${n.cat}`) }}</Chip></NuxtLink>
          <time :datetime="n.date" class="inline-flex items-center gap-1.5"><Icon name="calendar" :size="15" />{{ date }}</time>
          <span class="inline-flex items-center gap-1.5"><Icon name="eye" :size="15" />{{ t('news.views', { n: formatNumber(n.views, locale) }) }}</span>
        </div>
        <h1 class="mt-5 font-serif text-[32px] leading-tight text-txt md:text-[46px]">{{ tx(n.title) }}</h1>
      </div>
    </header>

    <div class="bg-ink-900 pb-20">
      <div class="container-x max-w-[920px]">
        <button v-if="n.img" type="button" class="zoom -mt-1 block w-full overflow-hidden rounded-card bg-ink-700" :aria-label="t('gallery.open')" @click="lightbox = 0">
          <SmartImg :src="n.img" :alt="tx(n.title)" width="1200" height="800" sizes="sm:100vw lg:920px" preload class="max-h-[560px] w-full object-cover" />
        </button>

        <div class="prose-dark mt-10 text-[17px]">
          <p v-for="(p, i) in n.body" :key="i">{{ tx(p) }}</p>
        </div>

        <section v-if="images.length > 1" class="mt-10" aria-labelledby="h-photos">
          <h2 id="h-photos" class="font-serif text-2xl text-txt">{{ t('news.photos') }}</h2>
          <ul class="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
            <li v-for="(g, i) in n.gallery" :key="g.src">
              <button type="button" class="zoom block aspect-[4/3] w-full overflow-hidden rounded-[10px] bg-ink-700" :aria-label="`${t('gallery.open')} ${i + 1}`" @click="lightbox = i">
                <SmartImg :src="g.thumb" :alt="images[i]?.alt" width="600" height="450" class="h-full w-full object-cover" />
              </button>
            </li>
          </ul>
        </section>

        <div class="mt-10 flex flex-wrap items-center justify-between gap-4 border-y border-ink-600 py-5">
          <span v-if="!n.source" />
          <a v-if="n.source" :href="n.source" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 font-semibold text-accent hover:underline">
            <Icon name="telegram" />{{ t('news.tgView') }}<Icon name="external" :size="15" />
          </a>
          <div class="flex items-center gap-2">
            <span class="text-sm text-txt-300">{{ t('news.share') }}:</span>
            <a
              :href="`https://t.me/share/url?url=${encodeURIComponent(pageUrl)}&text=${encodeURIComponent(tx(n.title))}`"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex h-10 w-10 items-center justify-center rounded-full bg-ink-700 text-txt hover:text-accent"
              aria-label="Telegram"
            >
              <Icon name="telegram" />
            </a>
            <button type="button" class="inline-flex h-10 items-center gap-2 rounded-full bg-ink-700 px-4 text-sm text-txt hover:text-accent" @click="copyLink">
              <Icon :name="copied ? 'check' : 'copy'" :size="16" />
              <span aria-live="polite">{{ copied ? t('news.copied') : t('news.copyLink') }}</span>
            </button>
          </div>
        </div>

        <BaseButton to="/news" variant="ghost" class="mt-6 !px-0"><Icon name="arrow-left" />{{ t('news.back') }}</BaseButton>
      </div>

      <section class="container-x mt-16" aria-labelledby="h-related">
        <h2 id="h-related" class="font-serif text-[30px] text-txt">{{ t('news.related') }}</h2>
        <ul class="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <li v-for="r in related" :key="r.id"><NewsCard :item="r" /></li>
        </ul>
      </section>
    </div>

    <Lightbox v-model="lightbox" :images="images" />
  </article>
</template>
