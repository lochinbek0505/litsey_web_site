<script setup lang="ts">
import type { NuxtError } from '#app'
const props = defineProps<{ error: NuxtError }>()
const { t } = useI18n()
const localePath = useLocalePath()
useSeoMeta({ title: () => t('error.title'), robots: 'noindex' })
const handle = () => clearError({ redirect: localePath('/') })
</script>

<template>
  <NuxtLayout>
    <section class="bg-ink-800">
      <div class="container-x flex min-h-[60vh] flex-col items-start justify-center py-20">
        <p class="kicker mb-4">{{ props.error?.statusCode ?? 404 }}</p>
        <h1 class="font-serif text-[40px] text-txt md:text-h1">{{ t('error.title') }}</h1>
        <p class="mt-4 max-w-xl text-lg text-txt-200">{{ t('error.text') }}</p>
        <BaseButton class="mt-8" size="lg" @click="handle"><Icon name="arrow-left" />{{ t('error.home') }}</BaseButton>
      </div>
    </section>
  </NuxtLayout>
</template>
