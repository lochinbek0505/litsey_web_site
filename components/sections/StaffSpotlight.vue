<script setup lang="ts">
import type { StaffMember } from '~/composables/useData'
const props = defineProps<{ person: StaffMember }>()
const { t } = useI18n()
const { lt, tx } = useLocalized()
const localePath = useLocalePath()
const bookTo = computed(() => localePath({ path: '/contact', query: { topic: 'appointment', staff: String(props.person.id) } }))
</script>

<template>
  <article class="grid gap-8 md:grid-cols-[minmax(0,300px)_1fr] md:gap-10" :aria-label="t('staff.profile')" aria-live="polite">
    <!-- Ikki qavatli gold ramkali portret -->
    <div class="relative mx-auto w-full max-w-[300px] md:mx-0">
      <div class="relative aspect-[3/4] overflow-hidden rounded-[16px] shadow-lift">
        <StaffPortrait :name="person.name" :src="person.img" :uniform="person.dept !== 'Pedagoglar'" eager />
      </div>
    </div>

    <div class="flex min-w-0 flex-col justify-center">
      <Chip as="span" active size="sm" class="self-start">{{ t(`staff.depts.${person.dept}`) }}</Chip>
      <h3 class="mt-4 font-serif text-[32px] leading-tight text-txt md:text-[38px]">{{ tx(person.name) }}</h3>
      <p class="mt-2 text-[15px] font-semibold text-accent">{{ lt(person.role) }}</p>
      <p class="text-sm text-txt-300">{{ lt(person.rank) }}</p>
      <span class="my-5 block h-px w-24 bg-ink-500" aria-hidden="true" />
      <p class="max-w-xl text-[16px] leading-relaxed text-txt-200">{{ lt(person.bio) }}</p>

      <dl class="mt-6 grid max-w-xl grid-cols-2 gap-3">
        <div class="flex flex-col-reverse rounded-[12px] border border-ink-600 bg-ink-900/40 p-4">
          <dt class="text-xs text-txt-300">{{ t('staff.expLabel') }}</dt>
          <dd class="font-serif text-[30px] leading-none text-txt">{{ person.exp }}<span class="ml-1 font-sans text-sm text-txt-300">{{ t('staff.years') }}</span></dd>
        </div>
        <div class="flex flex-col-reverse rounded-[12px] border border-ink-600 bg-ink-900/40 p-4">
          <dt class="mt-1 text-xs text-txt-300">{{ t('staff.days') }}</dt>
          <dd class="flex items-start gap-2 text-[14px] font-semibold leading-snug text-txt"><Icon name="calendar" :size="16" class="mt-0.5 shrink-0 text-accent" />{{ lt(person.days) }}</dd>
        </div>
      </dl>

      <div class="mt-6 flex flex-wrap gap-3">
        <BaseButton :to="bookTo" shine>{{ t('staff.book') }} <Icon name="arrow-right" /></BaseButton>
      </div>
    </div>
  </article>
</template>
