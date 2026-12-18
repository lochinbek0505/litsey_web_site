<script setup lang="ts">
defineI18nRoute(false)
definePageMeta({ layout: 'admin', middleware: 'admin' })
useHead({ title: 'Hisob' })
const { api, notify, me } = useAdmin()
const f = reactive({ current: '', next: '', repeat: '' })
const err = ref('')
async function save() {
  err.value = ''
  if (f.next !== f.repeat) return (err.value = 'Yangi parollar mos emas')
  if (f.next.length < 10) return (err.value = 'Yangi parol kamida 10 belgi bo\'lsin')
  await api('/api/admin/password', { method: 'POST', body: { current: f.current, next: f.next } })
  Object.assign(f, { current: '', next: '', repeat: '' })
  notify('Parol yangilandi')
}
</script>

<template>
  <AdminPage title="Hisob" :lead="`Login: ${me?.username ?? ''}`">
    <form class="adm-card max-w-md space-y-4 p-6" @submit.prevent="save">
      <h2 class="font-sans text-lg font-semibold">Parolni almashtirish</h2>
      <div><label class="adm-label" for="a-c">Joriy parol</label><input id="a-c" v-model="f.current" type="password" class="adm-input" autocomplete="current-password" required></div>
      <div><label class="adm-label" for="a-n">Yangi parol</label><input id="a-n" v-model="f.next" type="password" class="adm-input" autocomplete="new-password" minlength="10" required></div>
      <div><label class="adm-label" for="a-r">Yangi parolni takrorlang</label><input id="a-r" v-model="f.repeat" type="password" class="adm-input" autocomplete="new-password" required></div>
      <p v-if="err" class="text-sm text-[#e5534b]" role="alert">{{ err }}</p>
      <button type="submit" class="adm-btn adm-btn-primary">Saqlash</button>
    </form>
  </AdminPage>
</template>
