import siteJson from '../../data/site.json'
import statsJson from '../../data/stats.json'
import prideJson from '../../data/pride.json'
import partnersJson from '../../data/partners.json'
import libraryJson from '../../data/library.json'
import admissionJson from '../../data/admission.json'
import scheduleJson from '../../data/schedule.json'
import { EMAIL_RE } from '../../utils/validation'

/**
 * Saytning tuzilmali kontenti (sozlamalar, statistika, bitiruvchilar, hamkorlar, kutubxona, qabul, dars jadvali).
 * Bazada `content:<kalit>` sifatida saqlanadi; bo'lmasa data/*.json dagi boshlang'ich qiymat.
 */
const SEED = {
  site: siteJson,
  stats: statsJson,
  pride: prideJson,
  partners: partnersJson,
  library: libraryJson,
  admission: admissionJson,
  schedule: scheduleJson,
}
export type ContentKey = keyof typeof SEED
export const CONTENT_KEYS = Object.keys(SEED) as ContentKey[]

export const getContent = <K extends ContentKey>(key: K): (typeof SEED)[K] => getSetting(`content:${key}`, SEED[key])
export const allContent = () => Object.fromEntries(CONTENT_KEYS.map((k) => [k, getContent(k)])) as { [K in ContentKey]: (typeof SEED)[K] }

/* ---------- Validatsiya (har bir kalit uchun) ---------- */
const arr = (v: unknown, max: number) => (Array.isArray(v) ? v.slice(0, max) : [])
const url = (v: unknown, max = 500) => {
  const s = str(v, max)
  return /^https?:\/\/[^\s]+$/.test(s) ? s : ''
}
const num = (v: unknown, min: number, max: number) => {
  const n = Number(v)
  return Number.isFinite(n) ? Math.min(max, Math.max(min, n)) : min
}
const isoDate = (v: unknown) => {
  const s = str(v, 40)
  if (Number.isNaN(Date.parse(s))) throw createError({ statusCode: 422, statusMessage: `Noto'g'ri sana: ${s}` })
  return new Date(s).toISOString()
}
const slugId = (v: unknown, fb: string) => (str(v, 40).toLowerCase().replace(/[^a-z0-9-]/g, '') || fb)

const SANITIZE: Record<ContentKey, (v: Record<string, unknown> | unknown[]) => unknown> = {
  site(v) {
    const o = v as Record<string, unknown>
    const phone = str(o.phone, 40)
    if (!/^\+?[\d\s()-]{7,}$/.test(phone)) throw createError({ statusCode: 422, statusMessage: 'Telefon raqami noto\'g\'ri' })
    const email = str(o.email, 120)
    if (!EMAIL_RE.test(email)) throw createError({ statusCode: 422, statusMessage: 'Email noto\'g\'ri' })
    const geo = (o.geo ?? {}) as Record<string, unknown>
    const hero = str(o.hero, 300)
    const video = str(o.videoPost, 80).replace(/^https?:\/\/t\.me\//, '')
    return {
      phone,
      phoneHref: `tel:${phone.replace(/[^\d+]/g, '')}`,
      email,
      telegram: url(o.telegram) || 'https://t.me/IIVsamAl',
      ministry: url(o.ministry) || 'https://iiv.uz',
      founded: int(o.founded, 1900, 2100),
      geo: { lat: num(geo.lat, -90, 90), lng: num(geo.lng, -180, 180) },
      videoPost: /^[A-Za-z0-9_]{4,}\/\d+$/.test(video) ? video : '',
      hero: hero.startsWith('/') ? hero : '/img/tg/6052-4.webp',
    }
  },
  stats: (v) =>
    arr(v, 8).map((x, i) => {
      const o = x as Record<string, unknown>
      return { key: slugId(o.key, `s${i + 1}`), value: int(o.value, 0, 10_000_000), suffix: str(o.suffix, 4), label: localized(o.label, 80) }
    }),
  pride: (v) =>
    arr(v, 24).map((x, i) => {
      const o = x as Record<string, unknown>
      const name = str(o.name, 100)
      if (!name) throw createError({ statusCode: 422, statusMessage: `${i + 1}-bitiruvchi: ism kiritilmagan` })
      const img = str(o.img, 300)
      return {
        id: int(o.id, 1, 1e9) || i + 1,
        name,
        year: int(o.year, 1990, 2100),
        tag: localized(o.tag, 60),
        path: localized(o.path, 200),
        quote: localized(o.quote, 400),
        ach: arr(o.ach, 6).map((a) => localized(a, 200)).filter((a) => a.uz),
        ...(img.startsWith('/') && { img }),
      }
    }),
  partners: (v) =>
    arr(v, 40).map((x, i) => {
      const o = x as Record<string, unknown>
      const name = localized(o.name, 200)
      if (!name.uz) throw createError({ statusCode: 422, statusMessage: `${i + 1}-hamkor: nomi kiritilmagan` })
      return { id: slugId(o.id, `p${i + 1}`), mono: str(o.mono, 8), slug: str(o.slug, 120) || null, name }
    }),
  library: (v) =>
    arr(v, 300).map((x, i) => {
      const o = x as Record<string, unknown>
      const link = url(o.url)
      const title = str(o.title, 200)
      if (!title || !link) throw createError({ statusCode: 422, statusMessage: `${i + 1}-resurs: nomi va havolasi (https://…) kerak` })
      return { id: int(o.id, 1, 1e9) || i + 1, cat: oneOf(o.cat, ['law', 'edu', 'lib', 'lang'] as const, 'edu'), title, author: str(o.author, 120), url: link }
    }),
  admission(v) {
    const o = v as Record<string, unknown>
    const c = (o.campaign ?? {}) as Record<string, unknown>
    const steps = arr(c.steps, 4).map((s, i) => {
      const x = s as Record<string, unknown>
      return { key: ['apply', 'medical', 'fitness', 'test'][i]!, icon: ['file', 'shield', 'target', 'graduation'][i]!, start: isoDate(x.start), end: isoDate(x.end) }
    })
    if (steps.length !== 4) throw createError({ statusCode: 422, statusMessage: '4 ta bosqich sanasi kerak' })
    return {
      campaign: { year: int(c.year, 2000, 2100), seats: int(c.seats, 0, 100_000), start: isoDate(c.start), end: isoDate(c.end), steps },
      results: arr(o.results, 12)
        .map((r) => {
          const x = r as Record<string, unknown>
          return { year: int(x.year, 2000, 2100), applicants: int(x.applicants, 0, 1e6), admitted: int(x.admitted, 1, 1e6) }
        })
        .sort((a, b) => b.year - a.year),
    }
  },
  schedule(v) {
    const o = v as Record<string, unknown>
    const slots = arr(o.slots, 8).map((s) => str(s, 30))
    return {
      subjectHours: arr(o.subjectHours, 40).map((h) => int(h, 0, 40)),
      slots,
      grid: arr(o.grid, slots.length).map((row) => arr(row, 7).map((c) => int(c, 0, 39))),
    }
  },
}

export function saveContent(key: ContentKey, value: unknown) {
  if (!value || typeof value !== 'object') throw createError({ statusCode: 400, statusMessage: 'Ma\'lumot yo\'q' })
  const clean = SANITIZE[key](value as Record<string, unknown>)
  setSetting(`content:${key}`, clean)
  return clean
}
