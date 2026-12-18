<script setup lang="ts">
/**
 * Matnlar daraxtining bitta tuguni. `parents` — har bir tildagi ota obyekt/ro'yxat, `k` — kalit yoki indeks.
 * Satr → 3 tilli maydon; obyekt → ichki tugunlar; ro'yxat → elementlar (qo'shish/o'chirish/siljitish barcha tillarda birga).
 */
type Lang = 'uz' | 'ru' | 'en'
type Tree = Record<string | number, unknown>
const props = defineProps<{ parents: Record<Lang, Tree>; k: string | number; label: string; depth?: number }>()
const LANGS: Lang[] = ['uz', 'ru', 'en']
const LL: Record<Lang, string> = { uz: "O'z", ru: 'Ру', en: 'En' }
const id = useId()

const val = computed(() => props.parents.uz[props.k])
const kind = computed(() => (typeof val.value === 'string' ? 'str' : Array.isArray(val.value) ? 'arr' : val.value && typeof val.value === 'object' ? 'obj' : 'other'))
const child = (l: Lang) => props.parents[l][props.k] as Tree
const placeholders = computed(() => (typeof val.value === 'string' ? val.value.match(/\{\w+\}/g) ?? [] : []))
const long = computed(() => typeof val.value === 'string' && (val.value.length > 70 || val.value.includes('\n')))

const blank = (tpl: unknown): unknown =>
  typeof tpl === 'string' ? '' : Array.isArray(tpl) ? [] : tpl && typeof tpl === 'object' ? Object.fromEntries(Object.entries(tpl).map(([a, b]) => [a, blank(b)])) : tpl
function add() {
  const tpl = (val.value as unknown[])[0] ?? ''
  for (const l of LANGS) (child(l) as unknown as unknown[]).push(blank(tpl))
}
function remove(i: number) {
  for (const l of LANGS) (child(l) as unknown as unknown[]).splice(i, 1)
}
function move(i: number, d: number) {
  for (const l of LANGS) moveItem(child(l) as unknown as unknown[], i, d)
}
const humanize = (s: string) => s.replace(/([a-z])([A-Z0-9])/g, '$1 $2').replace(/^./, (c) => c.toUpperCase())
const itemLabel = (i: number) => {
  const item = (val.value as unknown[])[i]
  if (typeof item === 'string') return `${i + 1}`
  const o = item as Record<string, string>
  return `${i + 1}. ${o.title ?? o.q ?? o.year ?? o.time ?? ''}`.trim()
}
</script>

<template>
  <!-- Satr -->
  <div v-if="kind === 'str'" class="rounded-btn border border-ink-600 p-3">
    <p class="mb-2 flex flex-wrap items-center gap-2 text-xs font-semibold text-txt-300">
      {{ label }}
      <span v-for="p in placeholders" :key="p" class="rounded bg-ink-700 px-1.5 font-mono text-accent" title="Bu belgini o'chirmang — o'rniga qiymat qo'yiladi">{{ p }}</span>
    </p>
    <div class="grid gap-2 lg:grid-cols-3">
      <div v-for="l in LANGS" :key="l" class="flex items-start gap-2">
        <label :for="`${id}-${l}`" class="mt-2.5 w-6 shrink-0 text-[11px] font-semibold text-txt-400">{{ LL[l] }}</label>
        <textarea v-if="long" :id="`${id}-${l}`" v-model="(parents[l] as Record<string | number, string>)[k]" class="adm-input text-sm" rows="3" />
        <input v-else :id="`${id}-${l}`" v-model="(parents[l] as Record<string | number, string>)[k]" class="adm-input text-sm">
      </div>
    </div>
  </div>

  <!-- Obyekt -->
  <fieldset v-else-if="kind === 'obj'" class="rounded-btn border border-ink-600 p-3" :class="(depth ?? 0) === 0 ? 'border-0 p-0' : ''">
    <legend v-if="(depth ?? 0) > 0" class="px-1 text-xs font-semibold uppercase tracking-[.1em] text-accent">{{ label }}</legend>
    <div class="space-y-3">
      <TextNode
        v-for="ck in Object.keys(val as object)"
        :key="ck"
        :parents="{ uz: child('uz'), ru: child('ru'), en: child('en') }"
        :k="ck"
        :label="humanize(ck)"
        :depth="(depth ?? 0) + 1"
      />
    </div>
  </fieldset>

  <!-- Ro'yxat -->
  <fieldset v-else-if="kind === 'arr'" class="rounded-btn border border-dashed border-ink-500 p-3">
    <legend class="px-1 text-xs font-semibold uppercase tracking-[.1em] text-accent">{{ label }} ({{ (val as unknown[]).length }})</legend>
    <ol class="space-y-3">
      <li v-for="(_, i) in val as unknown[]" :key="i" class="rounded-btn bg-ink-900/60 p-3">
        <div class="mb-2 flex items-center justify-between gap-2">
          <span class="text-xs font-semibold text-txt-300">{{ itemLabel(i) }}</span>
          <span class="flex gap-1">
            <button type="button" class="adm-btn !h-7 !px-2" aria-label="Yuqoriga" @click="move(i, -1)"><Icon name="arrow-left" :size="12" class="rotate-90" /></button>
            <button type="button" class="adm-btn !h-7 !px-2" aria-label="Pastga" @click="move(i, 1)"><Icon name="arrow-right" :size="12" class="rotate-90" /></button>
            <button type="button" class="adm-btn adm-btn-danger !h-7 !px-2" aria-label="O'chirish" @click="remove(i)"><Icon name="close" :size="12" /></button>
          </span>
        </div>
        <TextNode :parents="{ uz: child('uz'), ru: child('ru'), en: child('en') }" :k="i" :label="`${i + 1}`" :depth="(depth ?? 0) + 1" />
      </li>
    </ol>
    <button type="button" class="adm-btn mt-3 !h-9" @click="add">+ Element qo'shish</button>
  </fieldset>
</template>
