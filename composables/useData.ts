import type { LocalizedText } from './useLocalized'
import siteSeed from '~/data/site.json'
import admissionSeed from '~/data/admission.json'
import scheduleSeed from '~/data/schedule.json'

export type NewsCat = 'events' | 'sport' | 'edu' | 'notice'
export interface GalleryImage {
  src: string
  thumb: string
  w: number
  h: number
  doc?: boolean
}
/** Ro'yxatlar uchun yengil ko'rinish (/api/public/content, /api/public/news) */
export interface NewsCard {
  id: number
  tgId: number | null
  slug: string
  cat: NewsCat
  date: string
  views: number
  img: string | null
  thumb: string | null
  coverIsDoc: boolean
  photos: number
  title: string
  excerpt: string
  pinned: boolean
}
export interface NewsItem extends NewsCard {
  gallery: GalleryImage[]
  body: string[]
  source: string | null
}
export type Dept = 'Rahbariyat' | 'Pedagoglar' | 'Murabbiylar'
export interface StaffMember {
  id: number
  dept: Dept
  name: string
  rank: LocalizedText
  role: LocalizedText
  exp: number
  days: LocalizedText
  bio: LocalizedText
  img?: string
}
export interface PrideItem {
  id: number
  name: string
  year: number
  tag: LocalizedText
  path: LocalizedText
  quote: LocalizedText
  ach: LocalizedText[]
  img?: string
}
export interface StatItem {
  key: string
  value: number
  suffix: string
  label?: LocalizedText
}
export interface GalleryItem extends GalleryImage {
  id: string
  alt: string
  cat: NewsCat
  date: string
  newsSlug: string
}
export interface LibraryItem {
  id: number
  cat: 'law' | 'edu' | 'lib' | 'lang'
  title: string
  author: string
  url: string
}

export interface DocumentItem {
  id: string
  cat: 'law' | 'internal' | 'form'
  kind: 'lex' | 'page' | 'print' | 'request' | 'file'
  url?: string
  number?: string
  date?: string
  title: LocalizedText
}

export const NEWS_CATS: NewsCat[] = ['events', 'sport', 'edu', 'notice']
export const DEPTS: Dept[] = ['Rahbariyat', 'Pedagoglar', 'Murabbiylar']


export interface ContentPayload {
  news: NewsCard[]
  staff: StaffMember[]
  documents: DocumentItem[]
}

/** Dinamik kontent (yangiliklar, xodimlar, hujjatlar) — bir marta yuklanadi, Telegram'dan yangi post kelganda yangilanadi */
export function useContent() {
  const { data, refresh } = useAsyncData('content', () => $fetch<ContentPayload>('/api/public/content'), {
    default: () => ({ news: [], staff: [], documents: [] }),
  })
  return {
    news: computed(() => data.value.news),
    staff: computed(() => data.value.staff),
    documents: computed(() => data.value.documents),
    refresh,
  }
}

/* ---------- Tuzilmali kontent (admin paneldan tahrirlanadi: /api/public/settings) ---------- */
export interface PartnerItem {
  id: string
  mono: string
  slug: string | null
  name: LocalizedText
}
export type SiteSettings = typeof siteSeed
export type AdmissionData = typeof admissionSeed
export type ScheduleData = typeof scheduleSeed
export interface SiteContent {
  site: SiteSettings
  stats: StatItem[]
  pride: PrideItem[]
  partners: PartnerItem[]
  library: LibraryItem[]
  admission: AdmissionData
  schedule: ScheduleData
}

// Ma'lumot hamma foydalanuvchilar uchun bir xil, shuning uchun modul darajasidagi reaktiv obyektlar yetarli.
// Har bir so'rovda plugins/content.ts ularni server'dagi joriy qiymat bilan yangilaydi.
export const site = reactive<SiteSettings>({ ...siteSeed })
export const stats = reactive<StatItem[]>([])
export const pride = reactive<PrideItem[]>([])
export const partners = reactive<PartnerItem[]>([])
export const library = reactive<LibraryItem[]>([])
export const admission = reactive<AdmissionData>(JSON.parse(JSON.stringify(admissionSeed)))
export const schedule = reactive<ScheduleData>(JSON.parse(JSON.stringify(scheduleSeed)))

export function applyContent(c: SiteContent) {
  Object.assign(site, c.site)
  stats.splice(0, stats.length, ...c.stats)
  pride.splice(0, pride.length, ...c.pride)
  partners.splice(0, partners.length, ...c.partners)
  library.splice(0, library.length, ...c.library)
  Object.assign(admission, c.admission)
  Object.assign(schedule, c.schedule)
}
