<script setup lang="ts">
import type { StaffMember } from '~/composables/useData'
defineProps<{ person: StaffMember; active: boolean }>()
defineEmits<{ select: [] }>()
const { t } = useI18n()
const { lt, tx } = useLocalized()
</script>

<template>
  <button
    type="button"
    class="group relative block w-full overflow-hidden rounded-[14px] text-left transition-all duration-500 ease-out"
    :class="active ? 'ring-2 ring-gold-500 ring-offset-2 ring-offset-ink-800' : 'hover:-translate-y-1.5 hover:shadow-lift'"
    :aria-pressed="active"
    @click="$emit('select')"
  >
    <div class="aspect-[3/4] overflow-hidden">
      <div class="h-full w-full transition-transform duration-700 ease-out group-hover:scale-105">
        <StaffPortrait :name="person.name" :src="person.img" :uniform="person.dept !== 'Pedagoglar'" />
      </div>
    </div>
    <div class="scope-dark absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink-950 via-ink-950/85 to-transparent px-4 pb-4 pt-12">
      <span class="block h-0.5 w-8 bg-gold-500 transition-all duration-500 group-hover:w-14" :class="active ? 'w-14' : ''" aria-hidden="true" />
      <span class="mt-2 block font-serif text-lg leading-tight text-txt">{{ tx(person.name) }}</span>
      <span class="mt-0.5 block text-[13px] leading-snug text-txt-200">{{ lt(person.role) }}</span>
      <span class="mt-2 inline-flex translate-y-2 items-center gap-1 text-xs font-semibold text-accent opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
        {{ t('staff.view') }} <Icon name="arrow-right" :size="13" />
      </span>
    </div>
  </button>
</template>
