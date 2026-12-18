<script setup lang="ts">
const { t } = useI18n()
const { state, panelOpen, inc, dec, toggle, reset, canInc, canDec, percent } = useA11y()
const toggles = [
  { key: 'contrast', icon: 'contrast' },
  { key: 'gray', icon: 'image' },
  { key: 'noimg', icon: 'eye' },
] as const
</script>

<template>
  <Transition name="fade">
    <section
      v-if="panelOpen"
      id="a11y-panel"
      class="scope-dark border-b border-ink-600 bg-ink-950"
      :aria-label="t('a11y.panelTitle')"
      @keydown.esc="panelOpen = false"
    >
      <div class="container-x flex flex-wrap items-center gap-x-8 gap-y-4 py-4 text-sm">
        <h2 class="font-serif text-lg text-accent">{{ t('a11y.panelTitle') }}</h2>
        <div class="flex items-center gap-2" role="group" :aria-label="t('a11y.fontSize')">
          <span class="text-txt-300">{{ t('a11y.fontSize') }}</span>
          <button type="button" class="h-9 w-10 rounded-btn border border-ink-500 font-semibold hover:border-gold-500 disabled:opacity-40" :disabled="!canDec" :aria-label="t('a11y.fontDec')" @click="dec">A−</button>
          <output class="w-12 text-center font-semibold text-txt" aria-live="polite">{{ percent }}%</output>
          <button type="button" class="h-9 w-10 rounded-btn border border-ink-500 font-semibold hover:border-gold-500 disabled:opacity-40" :disabled="!canInc" :aria-label="t('a11y.fontInc')" @click="inc">A+</button>
        </div>
        <div class="flex flex-wrap gap-2">
          <button
            v-for="x in toggles"
            :key="x.key"
            type="button"
            role="switch"
            :aria-checked="state[x.key]"
            class="inline-flex h-9 items-center gap-2 rounded-chip border px-4 font-semibold transition-colors"
            :class="state[x.key] ? 'border-gold-500 bg-gold-500 text-ink-950' : 'border-ink-500 text-txt-200 hover:border-gold-500'"
            @click="toggle(x.key)"
          >
            <Icon :name="x.icon" :size="16" /> {{ t(`a11y.${x.key}`) }}
          </button>
        </div>
        <LangSwitch class="sm:hidden" size="md" />
        <div class="ml-auto flex gap-2">
          <BaseButton variant="outline" size="sm" @click="reset">{{ t('a11y.reset') }}</BaseButton>
          <BaseButton variant="ghost" size="sm" @click="panelOpen = false"><Icon name="close" :size="16" />{{ t('a11y.close') }}</BaseButton>
        </div>
      </div>
    </section>
  </Transition>
</template>
