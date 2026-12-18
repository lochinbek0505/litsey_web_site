<script setup lang="ts">
const { t, locale } = useI18n()
const { strs, objs } = useTmList()
useSeoMeta({ title: () => t('admission.seoTitle'), ogTitle: () => t('admission.title'), description: () => t('admission.lead') })


const docs = computed(() => strs('admission.docs'))
const steps = computed(() => objs('admission.steps'))
const faq = computed(() => objs('admission.faq'))
const activeStep = ref(0)
const openFaq = ref<number | null>(0)
const maxApplicants = computed(() => Math.max(1, ...admission.results.map((r) => r.applicants)))
</script>

<template>
  <div>
    <PageHero :kicker="t('admission.kicker')" :title="t('admission.title')" :lead="t('admission.lead')" :crumb="t('nav.admission')">
      <div class="mt-8 flex flex-wrap gap-3">
        <BaseButton :to="{ path: '/contact', query: { topic: 'admission' } }" size="lg">{{ t('admission.ctaBtn') }}<Icon name="arrow-right" /></BaseButton>
        <BaseButton variant="outline" size="lg" :href="site.phoneHref"><Icon name="phone" />{{ site.phone }}</BaseButton>
      </div>
    </PageHero>

    <!-- Bosqichlar stepper -->
    <section class="bg-ink-900 py-20" aria-labelledby="h-steps">
      <div class="container-x">
        <SectionHeading id="h-steps" v-reveal :title="t('admission.stepsTitle')" />
        <ol class="mt-10 grid gap-4 md:grid-cols-4" role="tablist" :aria-label="t('admission.stepsTitle')">
          <li v-for="(s, i) in steps" :key="i" class="relative">
            <button
              :id="`step-tab-${i}`"
              type="button"
              role="tab"
              :aria-selected="activeStep === i"
              aria-controls="step-panel"
              class="group flex w-full items-center gap-4 rounded-card border p-4 text-left transition-colors md:flex-col md:items-start"
              :class="activeStep === i ? 'border-gold-500 bg-ink-700' : 'border-ink-600 hover:border-ink-400'"
              @click="activeStep = i"
            >
              <span
                class="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full font-serif text-lg"
                :class="i < activeStep ? 'bg-gold-500 text-ink-950' : i === activeStep ? 'border-2 border-gold-500 text-accent' : 'border border-ink-400 text-txt-300'"
              >
                <Icon v-if="i < activeStep" name="check" :size="18" />
                <template v-else>{{ i + 1 }}</template>
              </span>
              <span>
                <span class="block text-xs font-semibold uppercase tracking-[.12em] text-txt-300">{{ t('admission.stepOf', { n: i + 1 }) }}</span>
                <span class="mt-1 block font-semibold text-txt">{{ s.title }}</span>
                <span class="block text-sm text-accent">{{ s.date }}</span>
              </span>
            </button>
            <span v-if="i < steps.length - 1" class="absolute -right-3 top-1/2 hidden h-px w-2 bg-ink-500 md:block" aria-hidden="true" />
          </li>
        </ol>
        <div id="step-panel" role="tabpanel" :aria-labelledby="`step-tab-${activeStep}`" class="mt-6 rounded-card bg-ink-700 p-6 md:p-8" aria-live="polite">
          <p class="font-serif text-2xl text-txt">{{ steps[activeStep]?.title }}</p>
          <p class="mt-3 max-w-3xl text-lg text-txt-200">{{ steps[activeStep]?.text }}</p>
          <div class="mt-6 flex gap-3">
            <BaseButton variant="outline" size="sm" :disabled="activeStep === 0" @click="activeStep--"><Icon name="arrow-left" :size="16" />{{ t('pride.prev') }}</BaseButton>
            <BaseButton variant="outline" size="sm" :disabled="activeStep === steps.length - 1" @click="activeStep++">{{ t('pride.next') }}<Icon name="arrow-right" :size="16" /></BaseButton>
          </div>
        </div>
      </div>
    </section>

    <!-- Hujjatlar -->
    <section class="bg-ink-800 py-20" aria-labelledby="h-docs">
      <div class="container-x grid gap-12 lg:grid-cols-2">
        <div>
          <SectionHeading id="h-docs" v-reveal :title="t('admission.docsTitle')" />
          <ol class="mt-8 space-y-3">
            <li v-for="(d, i) in docs" :key="i" v-reveal:left="i * 60" class="flex items-start gap-4 rounded-btn border border-ink-600 p-4">
              <span class="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gold-500 text-sm font-semibold text-ink-950">{{ i + 1 }}</span>
              <span class="text-txt-100">{{ d }}</span>
            </li>
          </ol>
        </div>
        <!-- Natijalar -->
        <div>
          <SectionHeading id="h-results" :title="t('admission.resultsTitle')" />
          <p class="mt-3 text-txt-300">{{ t('admission.resultsLead') }}</p>
          <div class="mt-8 overflow-x-auto rounded-card border border-ink-600">
            <table class="w-full min-w-[420px] text-left text-[15px]">
              <thead class="bg-ink-700">
                <tr>
                  <th scope="col" class="px-4 py-3 font-semibold text-txt-200">{{ t('admission.year') }}</th>
                  <th scope="col" class="px-4 py-3 font-semibold text-txt-200">{{ t('admission.applicants') }}</th>
                  <th scope="col" class="px-4 py-3 font-semibold text-txt-200">{{ t('admission.admitted') }}</th>
                  <th scope="col" class="px-4 py-3 font-semibold text-txt-200">{{ t('admission.ratio') }}</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="r in admission.results" :key="r.year" class="border-t border-ink-600">
                  <th scope="row" class="px-4 py-3 font-serif text-lg text-accent">{{ r.year }}</th>
                  <td class="px-4 py-3">
                    <div class="flex items-center gap-3">
                      <span class="w-12 text-txt">{{ formatNumber(r.applicants, locale) }}</span>
                      <span class="hidden h-1.5 flex-1 rounded-full bg-ink-600 sm:block" aria-hidden="true">
                        <span class="block h-full rounded-full bg-gold-500" :style="{ width: `${(r.applicants / maxApplicants) * 100}%` }" />
                      </span>
                    </div>
                  </td>
                  <td class="px-4 py-3 text-txt">{{ r.admitted }}</td>
                  <td class="px-4 py-3 text-txt-200">{{ (r.applicants / r.admitted).toFixed(1) }} : 1</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>

    <!-- FAQ -->
    <section class="bg-ink-900 py-20" aria-labelledby="h-faq">
      <div class="container-x grid gap-12 lg:grid-cols-[1fr_1.6fr]">
        <div>
          <SectionHeading id="h-faq" v-reveal :title="t('admission.faqTitle')" />
          <div class="mt-8 rounded-card bg-ink-700 p-6">
            <p class="font-serif text-xl text-txt">{{ t('admission.cta') }}</p>
            <p class="mt-2 text-txt-200">{{ t('admission.ctaText') }}</p>
            <BaseButton :to="{ path: '/contact', query: { topic: 'admission' } }" class="mt-5">{{ t('admission.ctaBtn') }}</BaseButton>
          </div>
        </div>
        <ul class="divide-y divide-ink-600 border-y border-ink-600">
          <li v-for="(f, i) in faq" :key="i">
            <h3>
              <button
                :id="`faq-btn-${i}`"
                type="button"
                class="flex w-full items-center justify-between gap-6 py-5 text-left font-sans text-[17px] font-semibold text-txt hover:text-accent"
                :aria-expanded="openFaq === i"
                :aria-controls="`faq-panel-${i}`"
                @click="openFaq = openFaq === i ? null : i"
              >
                {{ f.q }}
                <Icon name="chevron-down" :size="20" class="text-accent transition-transform" :class="openFaq === i ? 'rotate-180' : ''" />
              </button>
            </h3>
            <div v-show="openFaq === i" :id="`faq-panel-${i}`" role="region" :aria-labelledby="`faq-btn-${i}`" class="pb-5 pr-10 leading-relaxed text-txt-200">
              {{ f.a }}
            </div>
          </li>
        </ul>
      </div>
    </section>
  </div>
</template>
