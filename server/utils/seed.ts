// Boshlang'ich ma'lumotlar (faqat bo'sh bazani to'ldirish uchun)
import newsJson from '../../data/news.json'
import staffJson from '../../data/staff.json'
import docsJson from '../../data/documents.json'

interface SeedNews {
  id: number
  slug: string
  cat: string
  date: string
  views: number
  img: string
  thumb: string
  coverIsDoc?: boolean
  gallery?: unknown[]
  title: string
  excerpt?: string
  body?: string[]
  source?: string
}
interface SeedStaff {
  id: number
  dept: string
  name: string
  rank: unknown
  role: unknown
  exp: number
  days: unknown
  bio: unknown
  img?: string
}
interface SeedDoc {
  id: string
  cat: string
  kind: string
  url?: string
  number?: string
  date?: string
  title: unknown
}

export const seedNews = newsJson as SeedNews[]
export const seedStaff = staffJson as SeedStaff[]
export const seedDocs = docsJson as SeedDoc[]
