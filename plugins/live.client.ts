/**
 * Jonli yangilanish: Telegram kanalga post qo'yilishi bilan server SSE orqali xabar beradi,
 * sahifa ma'lumotlari qayta yuklanadi va bildirishnoma chiqadi.
 */
export interface LiveToast {
  id: number
  slug?: string
  title?: string
  cat?: string
}
export default defineNuxtPlugin(() => {
  const toasts = useState<LiveToast[]>('live-toasts', () => [])
  const route = useRoute()
  if (route.path.startsWith('/admin') || typeof EventSource === 'undefined') return

  let es: EventSource | null = null
  let retry = 2000
  const connect = () => {
    es = new EventSource('/api/public/events')
    es.addEventListener('open', () => (retry = 2000))
    es.addEventListener('news', (msg) => {
      const e = JSON.parse((msg as MessageEvent).data) as { type: string; id: number; slug?: string; title?: string; cat?: string }
      refreshNuxtData(['content', 'news-list'])
      if (e.slug && route.params.slug === e.slug) refreshNuxtData(`news-${e.slug}`)
      if (e.type === 'created') {
        toasts.value = [{ id: e.id, slug: e.slug, title: e.title, cat: e.cat }, ...toasts.value].slice(0, 3)
        setTimeout(() => (toasts.value = toasts.value.filter((x) => x.id !== e.id)), 12_000)
      }
    })
    es.addEventListener('error', () => {
      es?.close()
      setTimeout(connect, retry)
      retry = Math.min(retry * 2, 60_000)
    })
  }
  connect()
  document.addEventListener('visibilitychange', () => {
    // Fonda qolgan tab qaytganda ma'lumotni yangilaymiz
    if (document.visibilityState === 'visible') refreshNuxtData(['content'])
  })
})
