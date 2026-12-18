<script setup lang="ts">
/** O'zbek / rus / ingliz tilidagi maydon (kirill avtomatik) */
defineProps<{ label: string; textarea?: boolean; required?: boolean }>()
const model = defineModel<Record<string, string>>({ required: true })
const id = useId()
const LANGS = [
  { k: 'uz', l: "O'z" },
  { k: 'ru', l: 'Ру' },
  { k: 'en', l: 'En' },
]
</script>

<template>
  <fieldset>
    <legend class="adm-label">{{ label }}<span v-if="required" class="text-accent"> *</span></legend>
    <div class="space-y-2">
      <div v-for="x in LANGS" :key="x.k" class="flex items-start gap-2">
        <label :for="`${id}-${x.k}`" class="mt-2.5 w-7 shrink-0 text-xs font-semibold text-txt-300">{{ x.l }}</label>
        <textarea v-if="textarea" :id="`${id}-${x.k}`" v-model="model[x.k]" class="adm-input" rows="3" :required="required && x.k === 'uz'" />
        <input v-else :id="`${id}-${x.k}`" v-model="model[x.k]" class="adm-input" :required="required && x.k === 'uz'">
      </div>
    </div>
  </fieldset>
</template>
