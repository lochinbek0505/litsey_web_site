<script setup lang="ts">
const { t } = useI18n()
const { strs, objs } = useTmList()
useSeoMeta({ title: () => t('education.seoTitle'), ogTitle: () => t('education.seoTitle'), description: () => t('education.lead') })

const tracks = computed(() => objs('education.tracks'))
const subjects = computed(() => strs('education.subjects'))
const days = computed(() => strs('education.daysShort'))
const routine = computed(() => objs('education.routine'))
</script>

<template>
  <div>
    <PageHero :kicker="t('education.kicker')" :title="t('education.title')" :lead="t('education.lead')" :crumb="t('nav.education')" />

    <section class="bg-ink-900 py-20" aria-labelledby="h-tracks">
      <div class="container-x">
        <SectionHeading id="h-tracks" v-reveal :title="t('education.tracksTitle')" />
        <ul class="mt-10 grid gap-6 md:grid-cols-2">
          <li v-for="(tr, i) in tracks" :key="i" v-reveal="i * 120" class="lift rounded-card bg-ink-700 p-7">
            <Icon :name="i === 0 ? 'book' : 'file'" :size="28" class="text-accent" />
            <h3 class="mt-4 font-serif text-2xl text-txt">{{ tr.title }}</h3>
            <p class="mt-3 leading-relaxed text-txt-200">{{ tr.text }}</p>
            <p class="mt-5 text-sm font-semibold text-accent">{{ tr.subjects }}</p>
          </li>
        </ul>
      </div>
    </section>

    <section class="bg-ink-800 py-20" aria-labelledby="h-subjects">
      <div class="container-x">
        <SectionHeading id="h-subjects" v-reveal :title="t('education.subjectsTitle')" />
        <ul class="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <li v-for="(s, i) in subjects" :key="i" v-reveal="(i % 3) * 70" class="flex items-center justify-between gap-4 rounded-btn border border-ink-600 px-5 py-4">
            <span class="font-medium text-txt">{{ s }}</span>
            <span class="shrink-0 text-sm text-txt-300"><b class="text-accent">{{ schedule.subjectHours[i] }}</b> {{ t('education.hours') }}</span>
          </li>
        </ul>
      </div>
    </section>

    <section class="bg-ink-900 py-20" aria-labelledby="h-schedule">
      <div class="container-x grid gap-12 lg:grid-cols-[1.6fr_1fr]">
        <div class="min-w-0">
          <SectionHeading id="h-schedule" v-reveal :title="t('education.scheduleTitle')" />
          <p class="mt-3 text-sm text-txt-300">{{ t('education.scheduleNote') }}</p>
          <div class="mt-8 overflow-x-auto rounded-card border border-ink-600" tabindex="0" role="region" :aria-labelledby="'h-schedule'">
            <table class="w-full min-w-[680px] border-collapse text-sm">
              <thead>
                <tr class="bg-ink-700 text-left">
                  <th scope="col" class="px-4 py-3 font-semibold text-txt-200">{{ t('education.time') }}</th>
                  <th v-for="d in days" :key="d" scope="col" class="px-4 py-3 font-semibold text-accent">{{ d }}</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="(row, r) in schedule.grid" :key="r" class="border-t border-ink-600">
                  <th scope="row" class="whitespace-nowrap px-4 py-3 text-left font-medium text-txt-300">{{ schedule.slots[r] }}</th>
                  <td v-for="(s, c) in row" :key="c" class="px-4 py-3 text-txt-100">{{ subjects[s] }}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
        <div>
          <h2 id="h-routine" class="font-serif text-[30px] text-txt md:text-h2">{{ t('education.dayRoutineTitle') }}</h2>
          <ol class="mt-8 space-y-0">
            <li v-for="(r, i) in routine" :key="i" class="flex gap-5 border-b border-ink-600 py-3.5">
              <span class="w-14 shrink-0 font-semibold text-accent">{{ r.time }}</span>
              <span class="text-txt-200">{{ r.text }}</span>
            </li>
          </ol>
        </div>
      </div>
    </section>
  </div>
</template>
