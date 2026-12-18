<script setup lang="ts">
const route = useRoute()
const { api, notices, me } = useAdmin()
const { init: initTheme, theme, toggle } = useTheme()
const open = ref(false)
onMounted(initTheme)
useHead({ meta: [{ name: 'robots', content: 'noindex, nofollow' }], titleTemplate: (t) => (t ? `${t} — Admin` : 'Admin') })

const NAV = [
  { group: '', items: [{ to: '/admin', label: 'Boshqaruv paneli', icon: 'globe' }] },
  {
    group: 'Kontent',
    items: [
      { to: '/admin/news', label: 'Yangiliklar', icon: 'file' },
      { to: '/admin/staff', label: 'Xodimlar', icon: 'users' },
      { to: '/admin/documents', label: 'Hujjatlar', icon: 'book' },
      { to: '/admin/pride', label: 'Bitiruvchilar', icon: 'award' },
      { to: '/admin/partners', label: 'Hamkorlar', icon: 'briefcase' },
      { to: '/admin/library', label: 'Kutubxona', icon: 'book' },
    ],
  },
  {
    group: 'Sahifalar',
    items: [
      { to: '/admin/home', label: 'Bosh sahifa', icon: 'star' },
      { to: '/admin/admission', label: 'Qabul', icon: 'graduation' },
      { to: '/admin/schedule', label: 'Dars jadvali', icon: 'calendar' },
      { to: '/admin/texts', label: 'Matnlar', icon: 'file' },
    ],
  },
  {
    group: 'Murojaatlar',
    items: [
      { to: '/admin/messages', label: 'Murojaatlar', icon: 'mail' },
      { to: '/admin/typos', label: 'Xato xabarlari', icon: 'eye' },
    ],
  },
  {
    group: 'Tizim',
    items: [
      { to: '/admin/settings', label: 'Sayt sozlamalari', icon: 'shield' },
      { to: '/admin/telegram', label: 'Telegram', icon: 'telegram' },
      { to: '/admin/account', label: 'Hisob', icon: 'user' },
    ],
  },
]
const active = (to: string) => (to === '/admin' ? route.path === '/admin' : route.path.startsWith(to))
watch(() => route.path, () => (open.value = false))

async function logout() {
  await api('/api/admin/logout', { method: 'POST' })
  me.value = null
  await navigateTo('/admin/login')
}
</script>

<template>
  <div class="min-h-screen bg-ink-900 text-txt lg:grid lg:grid-cols-[260px_1fr]">
    <aside
      class="fixed inset-y-0 left-0 z-40 flex w-[260px] flex-col border-r border-ink-600 bg-ink-800 transition-transform lg:sticky lg:top-0 lg:h-screen lg:translate-x-0"
      :class="open ? 'translate-x-0' : '-translate-x-full'"
    >
      <NuxtLink to="/admin" class="flex items-center gap-3 border-b border-ink-600 px-5 py-4">
        <span class="inline-flex h-10 w-10 overflow-hidden rounded-full bg-white"><img src="/logo.jpg" alt="" width="40" height="40"></span>
        <span class="leading-tight"><span class="block text-[11px] font-semibold uppercase tracking-[.14em] text-accent">Admin panel</span><span class="font-serif text-[15px]">Samarqand akademik litseyi</span></span>
      </NuxtLink>
      <nav class="flex-1 overflow-y-auto p-3" aria-label="Admin menyusi">
        <div v-for="g in NAV" :key="g.group" class="mb-3">
          <p v-if="g.group" class="px-3 pb-1 pt-2 text-[11px] font-semibold uppercase tracking-[.14em] text-txt-400">{{ g.group }}</p>
          <NuxtLink
            v-for="n in g.items"
            :key="n.to"
            :to="n.to"
            class="mb-0.5 flex items-center gap-3 rounded-btn px-3 py-2 text-[15px] font-medium transition-colors"
            :class="active(n.to) ? 'bg-ink-700 text-txt' : 'text-txt-200 hover:bg-ink-700/60 hover:text-txt'"
            :aria-current="active(n.to) ? 'page' : undefined"
          >
            <Icon :name="n.icon" :size="17" :class="active(n.to) ? 'text-accent' : 'text-txt-300'" />{{ n.label }}
          </NuxtLink>
        </div>
      </nav>
      <div class="space-y-2 border-t border-ink-600 p-3">
        <a href="/" target="_blank" class="adm-btn w-full"><Icon name="external" :size="15" />Saytni ochish</a>
        <button type="button" class="adm-btn w-full" @click="logout"><Icon name="arrow-left" :size="15" />Chiqish</button>
      </div>
    </aside>
    <div v-if="open" class="fixed inset-0 z-30 bg-ink-950/60 lg:hidden" @click="open = false" />

    <div class="min-w-0">
      <header class="sticky top-0 z-20 flex h-16 items-center justify-between gap-4 border-b border-ink-600 bg-ink-800/95 px-4 backdrop-blur sm:px-8">
        <button type="button" class="adm-btn !px-2.5 lg:hidden" aria-label="Menyuni ochish" @click="open = true"><Icon name="menu" :size="20" /></button>
        <div class="flex-1" />
        <button type="button" class="adm-btn !px-2.5" :aria-label="theme === 'dark' ? 'Kunduzgi rejim' : 'Tungi rejim'" @click="toggle"><Icon :name="theme === 'dark' ? 'sun' : 'moon'" :size="17" /></button>
        <span class="flex items-center gap-2 text-sm text-txt-200"><Icon name="user" :size="16" class="text-accent" />{{ me?.username }}</span>
      </header>
      <main class="p-4 sm:p-8">
        <slot />
      </main>
    </div>

    <div class="pointer-events-none fixed bottom-5 right-5 z-50 flex flex-col gap-2" aria-live="polite">
      <TransitionGroup name="swap">
        <div
          v-for="n in notices"
          :key="n.id"
          class="pointer-events-auto flex max-w-sm items-start gap-2 rounded-btn border px-4 py-3 text-sm shadow-lift"
          :class="n.kind === 'error' ? 'border-[#b3261e] bg-ink-800 text-[#e5534b]' : 'border-green-600 bg-ink-800 text-txt'"
          role="status"
        >
          <Icon :name="n.kind === 'error' ? 'close' : 'check'" :size="16" class="mt-0.5 shrink-0" />{{ n.text }}
        </div>
      </TransitionGroup>
    </div>
  </div>
</template>
