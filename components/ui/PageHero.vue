<script setup lang="ts">
defineProps<{ kicker: string; title: string; lead?: string; crumb?: string }>()
const { t } = useI18n()
const localePath = useLocalePath()
</script>

<template>
  <section class="bg-ink-800">
    <div class="container-x pb-14 pt-10 md:pb-16 md:pt-12">
      <nav :aria-label="'breadcrumb'" class="mb-8 text-sm text-txt-300">
        <ol class="flex flex-wrap items-center gap-2">
          <li><NuxtLink :to="localePath('/')" class="hover:text-accent">{{ t('nav.home') }}</NuxtLink></li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" class="text-txt-200">{{ crumb ?? title }}</li>
        </ol>
      </nav>
      <SectionHeading v-reveal :kicker="kicker" :title="title" as="h1" />
      <p v-if="lead" v-reveal="120" class="mt-5 max-w-3xl text-lg leading-relaxed text-txt-200">{{ lead }}</p>
      <slot />
    </div>
  </section>
</template>
