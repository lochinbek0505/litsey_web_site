<script setup lang="ts">
const { t } = useI18n()
const { objs } = useTmList()
useSeoMeta({ title: () => t('about.seoTitle'), ogTitle: () => t('about.seoTitle'), description: () => t('about.lead') })

const history = computed(() => objs('about.history'))
const mission = computed(() => objs('about.mission'))
const structure = computed(() => objs('about.structure'))
const { staff, news } = useContent()
const leaders = computed(() => staff.value.filter((s) => s.dept === 'Rahbariyat'))
const { lt, tx } = useLocalized()
const photo = computed(() => news.value.find((n) => n.img && !n.coverIsDoc && n.cat === 'events') ?? news.value.find((n) => n.img))
</script>

<template>
  <div>
    <PageHero :kicker="t('about.kicker')" :title="t('about.title')" :lead="t('about.lead')" :crumb="t('nav.about')" />

    <section class="bg-ink-900 py-20" aria-labelledby="h-history">
      <div class="container-x grid gap-12 lg:grid-cols-[1fr_1.1fr]">
        <div>
          <SectionHeading id="h-history" v-reveal :title="t('about.historyTitle')" />
          <ol class="relative mt-10 space-y-8 border-l border-ink-500 pl-8">
            <li v-for="(h, i) in history" :key="h.year" v-reveal:left="i * 100" class="relative">
              <span class="absolute -left-[39px] top-1 h-3.5 w-3.5 rounded-full border-2 border-gold-500 bg-ink-900" aria-hidden="true" />
              <p class="font-serif text-2xl text-accent">{{ h.year }}</p>
              <p class="mt-1 text-txt-200">{{ h.text }}</p>
            </li>
          </ol>
        </div>
        <figure v-if="photo" v-reveal:right class="zoom self-start overflow-hidden rounded-card shadow-lift">
          <SmartImg :src="photo.img!" :alt="tx(photo.title)" width="1200" height="900" sizes="sm:100vw lg:600px" class="aspect-[4/3] w-full object-cover" />
        </figure>
      </div>
    </section>

    <section class="bg-ink-800 py-20" aria-labelledby="h-mission">
      <div class="container-x">
        <SectionHeading id="h-mission" v-reveal :title="t('about.missionTitle')" />
        <ul class="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <li v-for="(m, i) in mission" :key="i" v-reveal="i * 90" class="lift rounded-card bg-ink-700 p-6">
            <p class="font-serif text-3xl text-accent">0{{ i + 1 }}</p>
            <h3 class="mt-3 font-sans text-lg font-semibold text-txt">{{ m.title }}</h3>
            <p class="mt-2 text-[15px] leading-relaxed text-txt-200">{{ m.text }}</p>
          </li>
        </ul>
      </div>
    </section>

    <section class="bg-ink-900 py-20" aria-labelledby="h-leaders">
      <div class="container-x">
        <SectionHeading id="h-leaders" v-reveal :title="t('about.leadersTitle')">
          <BaseButton to="/staff" variant="ghost" class="!px-0">{{ t('staff.all') }}<Icon name="arrow-right" /></BaseButton>
        </SectionHeading>
        <ul class="mt-10 grid gap-5 md:grid-cols-3">
          <li v-for="(p, i) in leaders" :key="p.id" v-reveal="i * 90" class="lift overflow-hidden rounded-card bg-ink-700 p-6">
            <div class="-mx-6 -mt-6 mb-5 aspect-[4/3] overflow-hidden rounded-t-card">
              <StaffPortrait :name="p.name" :src="p.img" />
            </div>
            <h3 class="font-serif text-xl text-txt">{{ tx(p.name) }}</h3>
            <p class="mt-1 text-sm text-accent">{{ lt(p.rank) }} · {{ lt(p.role) }}</p>
            <p class="mt-3 text-[15px] leading-relaxed text-txt-200">{{ lt(p.bio) }}</p>
          </li>
        </ul>
      </div>
    </section>

    <section class="bg-ink-800 py-20" aria-labelledby="h-structure">
      <div class="container-x">
        <SectionHeading id="h-structure" v-reveal :title="t('about.structureTitle')" />
        <ul class="mt-10 grid gap-px overflow-hidden rounded-card border border-ink-600 bg-ink-600 sm:grid-cols-2 lg:grid-cols-3">
          <li v-for="(s, i) in structure" :key="i" v-reveal:zoom="i * 60" class="bg-ink-800 p-6">
            <h3 class="flex items-center gap-3 font-sans text-[17px] font-semibold text-txt">
              <span class="inline-flex h-8 w-8 items-center justify-center rounded-full bg-ink-700 text-sm text-accent">{{ i + 1 }}</span>{{ s.title }}
            </h3>
            <p class="mt-2 pl-11 text-[15px] text-txt-200">{{ s.text }}</p>
          </li>
        </ul>
      </div>
    </section>
  </div>
</template>
