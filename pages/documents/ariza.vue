<script setup lang="ts">
const { t } = useI18n()
const { strs } = useTmList()
useSeoMeta({ title: () => t('form.seoTitle'), description: () => t('form.lead') })
const docs = computed(() => strs('admission.docs'))
const track = ref('')
function print() {
  window.print()
}
const line = 'w-full border-0 border-b border-dashed border-ink-400 bg-transparent px-1 pb-1 pt-2 text-txt focus:border-solid focus:border-gold-500 focus:outline-none print:border-black print:text-black'
</script>

<template>
  <div>
    <PageHero :kicker="t('documents.cats.form')" :title="t('form.title')" :lead="t('form.lead')" :crumb="t('form.title')" class="print:hidden">
      <div class="mt-8 flex flex-wrap gap-3">
        <BaseButton size="lg" shine @click="print"><Icon name="download" />{{ t('form.print') }}</BaseButton>
        <BaseButton to="/documents" variant="outline" size="lg"><Icon name="arrow-left" />{{ t('nav.documents') }}</BaseButton>
      </div>
      <p class="mt-5 flex max-w-2xl items-start gap-2 text-sm text-txt-300"><Icon name="shield" :size="16" class="mt-0.5 shrink-0 text-accent" />{{ t('form.privacy') }}</p>
    </PageHero>

    <section class="bg-ink-900 py-14 print:bg-white print:py-0">
      <div class="container-x">
        <form class="paper mx-auto max-w-[820px] rounded-card border border-ink-600 bg-ink-800 p-8 shadow-lift sm:p-12 print:max-w-none print:rounded-none print:border-0 print:p-0 print:shadow-none" @submit.prevent="print">
          <div class="ml-auto max-w-sm text-right text-[15px] leading-relaxed text-txt-100">
            <p>{{ t('form.to1') }}</p>
            <p class="font-semibold">{{ t('form.to2') }}</p>
            <p class="mt-3 text-left">{{ t('form.from') }}</p>
            <input :class="line" :aria-label="t('form.fio')">
            <span class="block text-left text-[11px] text-txt-300">{{ t('form.fio') }}</span>
          </div>

          <h2 class="mt-10 text-center font-serif text-3xl text-txt">{{ t('form.heading') }}</h2>
          <p class="mt-6 text-[15px] leading-relaxed text-txt-100">{{ t('form.body') }}</p>

          <div class="mt-8 grid gap-6 sm:grid-cols-2">
            <label class="block text-sm text-txt-300">{{ t('form.birth') }}<input type="text" :class="line"></label>
            <label class="block text-sm text-txt-300">{{ t('form.school') }}<input type="text" :class="line"></label>
            <label class="block text-sm text-txt-300 sm:col-span-2">{{ t('form.address') }}<input type="text" :class="line"></label>
            <label class="block text-sm text-txt-300">{{ t('form.phone') }}<input type="tel" :class="line"></label>
            <label class="block text-sm text-txt-300">{{ t('form.parent') }}<input type="text" :class="line"></label>
          </div>

          <fieldset class="mt-8">
            <legend class="text-sm font-semibold text-txt-200">{{ t('form.track') }}</legend>
            <div class="mt-3 flex flex-wrap gap-6">
              <label v-for="(tr, i) in [t('form.track1'), t('form.track2')]" :key="i" class="flex items-center gap-2 text-[15px] text-txt-100">
                <input v-model="track" type="radio" name="track" :value="String(i)" class="h-4 w-4 accent-gold-500">{{ tr }}
              </label>
            </div>
          </fieldset>

          <div class="mt-8">
            <p class="text-sm font-semibold text-txt-200">{{ t('form.attachments') }}</p>
            <ol class="mt-3 list-decimal space-y-1.5 pl-5 text-[15px] text-txt-100">
              <li v-for="(d, i) in docs" :key="i">{{ d }}</li>
            </ol>
          </div>

          <div class="mt-12 grid grid-cols-2 gap-10 text-sm text-txt-300">
            <div><span class="block border-b border-dashed border-ink-400 pb-6 print:border-black" />{{ t('form.date') }}</div>
            <div><span class="block border-b border-dashed border-ink-400 pb-6 print:border-black" />{{ t('form.sign') }}</div>
          </div>

          <div class="mt-10 flex justify-end print:hidden">
            <BaseButton type="submit" size="lg"><Icon name="download" />{{ t('form.print') }}</BaseButton>
          </div>
        </form>
      </div>
    </section>
  </div>
</template>

<style>
@media print {
  @page { margin: 18mm; }
  body { background: #fff !important; }
  header, footer, .scope-dark, #a11y-panel, button[aria-label] { display: none !important; }
  .paper, .paper * { color: #000 !important; background: transparent !important; }
}
</style>
