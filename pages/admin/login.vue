<script setup lang="ts">
defineI18nRoute(false)
definePageMeta({ layout: false })
useHead({ title: 'Admin panelga kirish', meta: [{ name: 'robots', content: 'noindex, nofollow' }] })
const route = useRoute()
const { init } = useTheme()
onMounted(init)
const form = reactive({ username: '', password: '' })
const error = ref('')
const busy = ref(false)

async function submit() {
  error.value = ''
  busy.value = true
  try {
    await $fetch('/api/admin/login', { method: 'POST', body: form })
    const next = typeof route.query.next === 'string' && route.query.next.startsWith('/admin') ? route.query.next : '/admin'
    await navigateTo(next)
  } catch (e) {
    const err = e as { statusCode?: number; data?: { statusMessage?: string } }
    error.value = err.statusCode === 429 ? 'Urinishlar juda ko\'p. 15 daqiqadan so\'ng qayta urinib ko\'ring.' : err.data?.statusMessage || 'Kirib bo\'lmadi'
    form.password = ''
  } finally {
    busy.value = false
  }
}
</script>

<template>
  <div class="flex min-h-screen items-center justify-center bg-ink-900 p-4">
    <form class="adm-card w-full max-w-sm p-8" @submit.prevent="submit">
      <div class="mb-6 flex flex-col items-center text-center">
        <span class="inline-flex h-16 w-16 overflow-hidden rounded-full bg-white"><img src="/logo.jpg" alt="" width="64" height="64"></span>
        <h1 class="mt-4 font-serif text-2xl text-txt">Admin panel</h1>
        <p class="text-sm text-txt-300">IIV Samarqand akademik litseyi</p>
      </div>
      <label class="adm-label" for="u">Login</label>
      <input id="u" v-model="form.username" class="adm-input" autocomplete="username" required autofocus>
      <label class="adm-label mt-4" for="p">Parol</label>
      <input id="p" v-model="form.password" type="password" class="adm-input" autocomplete="current-password" required>
      <p v-if="error" class="mt-4 rounded-btn border border-[#b3261e] px-3 py-2 text-sm text-[#e5534b]" role="alert">{{ error }}</p>
      <button type="submit" class="adm-btn adm-btn-primary mt-6 w-full" :disabled="busy">{{ busy ? 'Tekshirilmoqda…' : 'Kirish' }}</button>
      <a href="/" class="mt-4 block text-center text-sm text-txt-300 hover:text-accent">← Saytga qaytish</a>
    </form>
  </div>
</template>
