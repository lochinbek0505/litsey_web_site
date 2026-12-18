<script setup lang="ts">
import type { NewsCat } from '~/composables/useData'
const { t } = useI18n()
const localePath = useLocalePath()
const cat = ref<'all' | NewsCat>('all')
const { news } = useContent()

const items = computed(() => {
  const all = news.value
  const filtered = cat.value === 'all' ? all : all.filter((n) => n.cat === cat.value)
  // Kam natija bo'lsa — qolgan yangiliklar bilan 4 taga to'ldiriladi
  const rest = all.filter((n) => !filtered.includes(n))
  const list = [...filtered, ...rest].slice(0, 4)
  // Katta kartaga hujjat skani emas, haqiqiy foto chiqsin
  const li = list.findIndex((n) => !n.coverIsDoc)
  if (li > 0) list.unshift(...list.splice(li, 1))
  return list
})
const lead = computed(() => items.value[0])
const side = computed(() => items.value.slice(1, 4))
</script>

<template>
  <section class="bg-ink-900 pb-6 pt-[72px]" aria-labelledby="news-title">
    <div class="container-x">
      <SectionHeading id="news-title" v-reveal :kicker="t('news.kicker')" :title="t('news.title')">
        <NewsFilter v-model="cat" class="w-full lg:w-auto" />
      </SectionHeading>

      <div v-if="lead" class="mt-6 grid gap-6 lg:grid-cols-[1.45fr_1fr]" aria-live="polite">
        <div v-reveal:left class="relative">
          <Transition name="swap" mode="out-in">
            <NewsLeadCard :key="lead.id" :item="lead" />
          </Transition>
        </div>
        <div v-reveal:right="120" class="flex flex-col gap-3.5">
          <TransitionGroup tag="ul" name="list" class="relative flex flex-col gap-3.5">
            <li v-for="(n, i) in side" :key="n.id" :style="{ '--i': i }"><NewsSideCard :item="n" /></li>
          </TransitionGroup>
          <NuxtLink
            :to="localePath('/news')"
            class="btn-arrow mt-auto flex items-center justify-center gap-2 rounded-btn border border-ink-400 p-3 font-semibold text-txt-100 transition-colors hover:border-gold-500 hover:text-accent"
          >
            {{ t('news.all') }} <Icon name="arrow-right" :size="16" />
          </NuxtLink>
        </div>
      </div>
    </div>
  </section>
</template>
