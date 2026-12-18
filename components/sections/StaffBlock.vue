<script setup lang="ts">
import type { Dept } from '~/composables/useData'
const props = withDefaults(defineProps<{ withSearch?: boolean; asPage?: boolean }>(), { withSearch: false, asPage: false })
const { t } = useI18n()
const { lt, tx } = useLocalized()
const route = useRoute()
const { staff } = useContent()

const initialDept = (props.asPage && (DEPTS as string[]).includes(String(route.query.dept)) ? route.query.dept : 'Rahbariyat') as Dept
const dept = ref<Dept>(initialDept)
const query = ref('')
const selectedId = ref<number | null>(null)

const tabs = computed(() =>
  DEPTS.map((d) => ({ key: d, label: t(`staff.depts.${d}`), count: staff.value.filter((s) => s.dept === d).length })),
)

const list = computed(() => {
  const q = query.value.trim().toLowerCase()
  return staff.value.filter((s) => {
    if (q) return [s.name, tx(s.name), lt(s.role), lt(s.rank)].join(' ').toLowerCase().includes(q)
    return s.dept === dept.value
  })
})

// Yorliq yoki qidiruv o'zgarganda birinchi xodim tanlanadi
watch(
  list,
  (l) => {
    if (!l.some((s) => s.id === selectedId.value)) selectedId.value = l[0]?.id ?? null
  },
  { immediate: true },
)
watch(dept, () => (selectedId.value = list.value[0]?.id ?? null))
watch(
  () => route.query.dept,
  (d) => {
    if (props.asPage && (DEPTS as string[]).includes(String(d))) dept.value = d as Dept
  },
)

const selected = computed(() => staff.value.find((s) => s.id === selectedId.value) ?? null)
const tabModel = computed({
  get: () => dept.value as string,
  set: (v: string) => {
    dept.value = v as Dept
    query.value = ''
  },
})
</script>

<template>
  <section
    class="relative overflow-hidden bg-ink-800"
    :class="asPage ? 'pb-20 pt-4' : 'mt-[72px] border-y border-ink-600 py-20'"
    aria-labelledby="staff-title"
  >

    <div class="container-x relative">
      <SectionHeading v-if="!asPage" id="staff-title" v-reveal :kicker="t('staff.kicker')" :title="t('staff.title')">
        <BaseButton to="/staff" variant="ghost" class="!px-0">{{ t('staff.all') }}<Icon name="arrow-right" /></BaseButton>
      </SectionHeading>
      <h2 v-else id="staff-title" class="sr-only">{{ t('staff.title') }}</h2>

      <div class="flex flex-col gap-5 md:flex-row md:items-end md:justify-between" :class="asPage ? '' : 'mt-10'">
        <TabsUnderline v-model="tabModel" :items="tabs" :label="t('staff.tabs')" id-prefix="staff-tab" class="flex-1" />
        <div v-if="withSearch" class="relative md:w-80">
          <label for="staff-search" class="sr-only">{{ t('staff.search') }}</label>
          <Icon name="search" :size="18" class="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-txt-300" />
          <input
            id="staff-search"
            v-model="query"
            type="search"
            :placeholder="t('staff.search')"
            class="h-11 w-full rounded-btn border border-ink-500 bg-ink-900 pl-11 pr-4 text-txt placeholder:text-txt-400 focus:border-gold-500 focus:outline-none"
          >
        </div>
      </div>

      <div v-reveal="120" class="mt-10" role="tabpanel" :aria-labelledby="`staff-tab-${dept}`">
        <Transition name="swap" mode="out-in">
          <StaffSpotlight v-if="selected" :key="selected.id" :person="selected" />
          <p v-else class="py-8 text-txt-300" role="status">{{ t('staff.empty') }}</p>
        </Transition>

        <TransitionGroup v-if="list.length > 1" tag="ul" name="list" class="relative mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          <li v-for="(p, i) in list" :key="p.id" :style="{ '--i': i }">
            <StaffCard :person="p" :active="p.id === selectedId" @select="selectedId = p.id" />
          </li>
        </TransitionGroup>
      </div>
    </div>
  </section>
</template>
