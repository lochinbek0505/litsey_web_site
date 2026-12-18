<script setup lang="ts">
const { t } = useI18n()
const { lt } = useLocalized()
const localePath = useLocalePath()
</script>

<template>
  <section v-if="partners.length" id="partners" class="bg-ink-900 pb-6 pt-20" aria-labelledby="partners-title">
    <div class="container-x">
      <SectionHeading id="partners-title" v-reveal :kicker="t('partners.kicker')" :title="t('partners.title')" />
      <p v-reveal="80" class="mt-4 max-w-2xl text-txt-300">{{ t('partners.lead') }}</p>
      <ul class="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <li v-for="(p, i) in partners" :key="p.id" v-reveal="i * 70">
          <NuxtLink
            :to="p.slug ? localePath(`/news/${p.slug}`) : localePath('/news')"
            class="group flex h-full items-center gap-4 rounded-card border border-ink-600 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-gold-500 hover:shadow-lift"
          >
            <span class="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-ink-500 font-serif text-[13px] font-semibold text-accent transition-colors group-hover:bg-gold-500 group-hover:text-ink-950">{{ p.mono }}</span>
            <span class="min-w-0">
              <span class="block font-semibold leading-snug text-txt">{{ lt(p.name) }}</span>
              <span class="btn-arrow mt-1 inline-flex items-center gap-1 text-xs font-semibold text-accent">{{ t('partners.story') }} <Icon name="arrow-right" :size="13" /></span>
            </span>
          </NuxtLink>
        </li>
      </ul>
    </div>
  </section>
</template>
