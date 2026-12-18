import { useNow } from '@vueuse/core'

export type CampaignStatus = 'upcoming' | 'open' | 'review' | 'closed'

/** Qabul kampaniyasi: holat, teskari sanoq va joriy bosqich. Vaqt faqat brauzerda hisoblanadi (SSR'da "—"). */
export function useAdmission() {
  const c = admission.campaign
  const start = new Date(c.start).getTime()
  const end = new Date(c.end).getTime()
  const lastEnd = new Date(c.steps[c.steps.length - 1]!.end).getTime()

  const mounted = ref(false)
  const now = useNow({ interval: 1000 })
  onMounted(() => (mounted.value = true))

  const status = computed<CampaignStatus>(() => {
    const t = now.value.getTime()
    if (t < start) return 'upcoming'
    if (t <= end) return 'open'
    if (t <= lastEnd) return 'review'
    return 'closed'
  })
  const target = computed(() => (status.value === 'upcoming' ? start : status.value === 'open' ? end : lastEnd))
  const left = computed(() => {
    const ms = Math.max(0, target.value - now.value.getTime())
    return {
      d: Math.floor(ms / 86_400_000),
      h: Math.floor(ms / 3_600_000) % 24,
      m: Math.floor(ms / 60_000) % 60,
      s: Math.floor(ms / 1000) % 60,
    }
  })
  /** Joriy bosqich indeksi (-1 — hali boshlanmagan) */
  const stepIndex = computed(() => {
    const t = now.value.getTime()
    let idx = -1
    c.steps.forEach((s, i) => {
      if (t >= new Date(s.start).getTime()) idx = i
    })
    return idx
  })
  /** Kampaniya bo'yicha umumiy progress, 0..1 */
  const progress = computed(() => {
    const t = now.value.getTime()
    if (t <= start) return 0
    return Math.min(1, (t - start) / (lastEnd - start))
  })
  const last = admission.results[0]!
  const ratio = (last.applicants / last.admitted).toFixed(1)

  return { campaign: c, status, left, stepIndex, progress, mounted, ratio, lastYear: last }
}
