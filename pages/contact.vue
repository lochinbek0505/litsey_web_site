<script setup lang="ts">
const { t } = useI18n()
const { lt, tx } = useLocalized()
const route = useRoute()
useSeoMeta({ title: () => t('contact.seoTitle'), ogTitle: () => t('contact.title'), description: () => t('contact.lead') })

const { staff, documents } = useContent()
const qTopic = String(route.query.topic ?? '')
const form = reactive({
  name: '',
  phone: '+998',
  email: '',
  topic: (CONTACT_TOPICS as readonly string[]).includes(qTopic) ? qTopic : 'admission',
  staff: typeof route.query.staff === 'string' ? route.query.staff : '',
  message: '',
  agree: false,
})
// Hujjatlar sahifasidan so'rov: /contact?topic=other&doc=nizom
const reqDoc = documents.value.find((d) => d.id === route.query.doc)
if (reqDoc) form.message = t('documents.requestText', { doc: lt(reqDoc.title) })
const touched = ref(false)
const status = ref<'idle' | 'sending' | 'ok' | 'error'>('idle')
const ticket = ref('')

const errors = computed(() => (touched.value ? validateContact({ ...form, phone: form.phone === '+998' ? '' : form.phone }) : {}))
const msg = (k: keyof typeof form) => (errors.value[k] ? t(`contact.form.errors.${errors.value[k]}`) : undefined)
const staffOptions = computed(() => staff.value.map((s) => ({ id: String(s.id), label: `${tx(s.name)} — ${lt(s.role)}` })))

function onPhone(e: Event) {
  const el = e.target as HTMLInputElement
  form.phone = maskPhone(el.value)
  el.value = form.phone
}

const formEl = ref<HTMLFormElement | null>(null)
async function submit() {
  touched.value = true
  if (Object.keys(errors.value).length) {
    await nextTick()
    formEl.value?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus()
    return
  }
  status.value = 'sending'
  try {
    const res = await $fetch<{ ok: boolean; id: string }>('/api/contact', {
      method: 'POST',
      body: { ...form, staff: form.topic === 'appointment' ? form.staff : undefined },
    })
    ticket.value = res.id
    status.value = 'ok'
    Object.assign(form, { name: '', phone: '+998', email: '', message: '', agree: false })
    touched.value = false
    await nextTick()
    document.getElementById('c-success')?.scrollIntoView({ behavior: 'smooth', block: 'center' })
  } catch {
    status.value = 'error'
  }
}

const { lat, lng } = site.geo
const bbox = `${lng - 0.008},${lat - 0.004},${lng + 0.008},${lat + 0.004}`
const inputCls =
  'w-full rounded-btn border bg-ink-900 px-4 text-txt placeholder:text-txt-400 focus:border-gold-500 focus:outline-none aria-[invalid=true]:border-gold-500'
</script>

<template>
  <div>
    <PageHero :kicker="t('contact.kicker')" :title="t('contact.title')" :lead="t('contact.lead')" :crumb="t('nav.contact')" />

    <section class="bg-ink-900 py-14 md:py-20">
      <div class="container-x grid gap-10 lg:grid-cols-[1fr_1.25fr]">
        <div class="space-y-6">
          <ul class="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
            <li class="flex gap-4 rounded-card bg-ink-700 p-5">
              <span class="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-ink-600 text-accent"><Icon name="pin" /></span>
              <span><span class="block text-sm text-txt-300">{{ t('contact.address') }}</span><span class="font-semibold text-txt">{{ t('site.address') }}</span></span>
            </li>
            <li class="flex gap-4 rounded-card bg-ink-700 p-5">
              <span class="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-ink-600 text-accent"><Icon name="phone" /></span>
              <span><span class="block text-sm text-txt-300">{{ t('contact.phone') }}</span><a :href="site.phoneHref" class="font-semibold text-txt hover:text-accent">{{ site.phone }}</a></span>
            </li>
            <li class="flex gap-4 rounded-card bg-ink-700 p-5">
              <span class="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-ink-600 text-accent"><Icon name="mail" /></span>
              <span class="min-w-0"><span class="block text-sm text-txt-300">{{ t('contact.email') }}</span><a :href="`mailto:${site.email}`" class="break-all font-semibold text-txt hover:text-accent">{{ site.email }}</a></span>
            </li>
            <li class="flex gap-4 rounded-card bg-ink-700 p-5">
              <span class="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-ink-600 text-accent"><Icon name="clock" /></span>
              <span><span class="block text-sm text-txt-300">{{ t('contact.hours') }}</span><span class="font-semibold text-txt">{{ t('site.hours') }}</span></span>
            </li>
          </ul>
          <div class="overflow-hidden rounded-card border border-ink-600">
            <iframe
              :title="t('contact.mapTitle')"
              :src="`https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${lat},${lng}`"
              class="block h-[320px] w-full border-0 grayscale-[.3] invert-[.9] hue-rotate-180"
              loading="lazy"
            />
            <a :href="`https://www.openstreetmap.org/?mlat=${lat}&mlon=${lng}#map=17/${lat}/${lng}`" target="_blank" rel="noopener noreferrer" class="flex items-center justify-center gap-2 bg-ink-700 py-3 text-sm font-semibold text-accent hover:underline">
              <Icon name="external" :size="15" />{{ t('contact.openMap') }}
            </a>
          </div>
        </div>

        <div class="rounded-card border border-ink-600 bg-ink-800 p-6 md:p-8">
          <h2 class="font-serif text-[28px] text-txt">{{ t('contact.form.title') }}</h2>
          <div v-if="status === 'ok'" id="c-success" class="mt-6 flex items-start gap-3 rounded-btn border border-gold-500 bg-ink-700 p-4 text-txt" role="status">
            <Icon name="check" class="mt-0.5 text-accent" />{{ t('contact.form.success', { id: ticket }) }}
          </div>
          <form ref="formEl" class="mt-6 grid gap-5 sm:grid-cols-2" novalidate @submit.prevent="submit">
            <FormField id="c-name" :label="t('contact.form.name')" :error="msg('name')" required class="sm:col-span-2">
              <template #default="{ invalid, describedby }">
                <input id="c-name" v-model="form.name" type="text" autocomplete="name" maxlength="80" :aria-invalid="invalid" :aria-describedby="describedby" :class="[inputCls, 'h-12 border-ink-500']">
              </template>
            </FormField>
            <FormField id="c-phone" :label="t('contact.form.phone')" :error="msg('phone')" required>
              <template #default="{ invalid, describedby }">
                <input id="c-phone" :value="form.phone" type="tel" inputmode="tel" autocomplete="tel" placeholder="+998 XX XXX-XX-XX" :aria-invalid="invalid" :aria-describedby="describedby" :class="[inputCls, 'h-12 border-ink-500']" @input="onPhone">
              </template>
            </FormField>
            <FormField id="c-email" :label="t('contact.form.email')" :error="msg('email')">
              <template #default="{ invalid, describedby }">
                <input id="c-email" v-model="form.email" type="email" autocomplete="email" maxlength="120" :aria-invalid="invalid" :aria-describedby="describedby" :class="[inputCls, 'h-12 border-ink-500']">
              </template>
            </FormField>
            <FormField id="c-topic" :label="t('contact.form.topic')" :error="msg('topic')" required :class="form.topic === 'appointment' ? '' : 'sm:col-span-2'">
              <template #default="{ invalid, describedby }">
                <select id="c-topic" v-model="form.topic" :aria-invalid="invalid" :aria-describedby="describedby" :class="[inputCls, 'h-12 border-ink-500']">
                  <option v-for="tp in CONTACT_TOPICS" :key="tp" :value="tp">{{ t(`contact.form.topics.${tp}`) }}</option>
                </select>
              </template>
            </FormField>
            <FormField v-if="form.topic === 'appointment'" id="c-staff" :label="t('contact.form.staff')">
              <select id="c-staff" v-model="form.staff" :class="[inputCls, 'h-12 border-ink-500']">
                <option value="">—</option>
                <option v-for="o in staffOptions" :key="o.id" :value="o.id">{{ o.label }}</option>
              </select>
            </FormField>
            <FormField id="c-msg" :label="t('contact.form.message')" :error="msg('message')" required class="sm:col-span-2">
              <template #default="{ invalid, describedby }">
                <textarea id="c-msg" v-model="form.message" rows="5" maxlength="2000" :aria-invalid="invalid" :aria-describedby="describedby" :class="[inputCls, 'border-ink-500 py-3']" />
              </template>
            </FormField>
            <div class="sm:col-span-2">
              <label class="flex cursor-pointer items-start gap-3 text-[15px] text-txt-200">
                <input v-model="form.agree" type="checkbox" class="mt-1 h-5 w-5 shrink-0 accent-gold-500" :aria-invalid="!!msg('agree')" :aria-describedby="msg('agree') ? 'c-agree-err' : undefined">
                {{ t('contact.form.agree') }}
              </label>
              <p v-if="msg('agree')" id="c-agree-err" class="mt-1.5 text-sm text-accent" role="alert">{{ msg('agree') }}</p>
            </div>
            <p v-if="status === 'error'" class="text-sm text-accent sm:col-span-2" role="alert">{{ t('contact.form.error') }}</p>
            <div class="sm:col-span-2">
              <BaseButton type="submit" size="lg" :disabled="status === 'sending'">
                {{ status === 'sending' ? t('contact.form.sending') : t('contact.form.send') }}<Icon name="arrow-right" />
              </BaseButton>
            </div>
          </form>
        </div>
      </div>
    </section>
  </div>
</template>
