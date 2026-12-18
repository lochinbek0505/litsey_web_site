/** Saytning tuzilmali kontentini (sozlamalar, statistika va h.k.) render'dan oldin yuklaydi */
export default defineNuxtPlugin({
  name: 'site-content',
  parallel: true,
  async setup() {
    const state = useState<SiteContent | null>('site-content', () => null)
    if (!state.value) {
      try {
        state.value = await $fetch<SiteContent>('/api/public/settings')
      } catch {
        return
      }
    }
    applyContent(state.value)
  },
})
