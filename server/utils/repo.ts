import type { SQLInputValue } from 'node:sqlite'

/* ---------- Turlar ---------- */
export interface GalleryImage {
  src: string
  thumb: string
  w: number
  h: number
  doc?: boolean
}
export interface NewsRow {
  id: number
  tg_id: number | null
  slug: string
  cat: string
  date: string
  views: number
  img: string | null
  thumb: string | null
  cover_is_doc: number
  gallery: string
  title: string
  excerpt: string
  body: string
  source: string | null
  status: string
  pinned: number
  edited: number
  created_at: string
  updated_at: string
}
export const NEWS_CATS = ['events', 'sport', 'edu', 'notice'] as const

const json = <T>(s: string | null | undefined, fb: T): T => {
  try {
    return s ? (JSON.parse(s) as T) : fb
  } catch {
    return fb
  }
}

/** Ommaviy ro'yxat uchun yengil ko'rinish (matnsiz) */
export function newsCard(r: NewsRow) {
  const gallery = json<GalleryImage[]>(r.gallery, [])
  return {
    id: r.id,
    tgId: r.tg_id,
    slug: r.slug,
    cat: r.cat,
    date: r.date,
    views: r.views,
    img: r.img,
    thumb: r.thumb,
    coverIsDoc: !!r.cover_is_doc,
    photos: gallery.length,
    title: r.title,
    excerpt: r.excerpt,
    pinned: !!r.pinned,
  }
}
export function newsFull(r: NewsRow) {
  return { ...newsCard(r), gallery: json<GalleryImage[]>(r.gallery, []), body: json<string[]>(r.body, []), source: r.source, status: r.status }
}

/* ---------- Yangiliklar ---------- */
export function listNews(opts: { cat?: string; q?: string; limit?: number; offset?: number; includeHidden?: boolean; status?: string }) {
  const where: string[] = []
  const args: SQLInputValue[] = []
  if (!opts.includeHidden) where.push(`status = 'published'`)
  else if (opts.status) {
    where.push('status = ?')
    args.push(opts.status)
  } else where.push(`status != 'deleted'`)
  if (opts.cat && (NEWS_CATS as readonly string[]).includes(opts.cat)) {
    where.push('cat = ?')
    args.push(opts.cat)
  }
  if (opts.q) {
    where.push('(title LIKE ? OR excerpt LIKE ? OR body LIKE ?)')
    const like = `%${opts.q.replace(/[%_]/g, '')}%`
    args.push(like, like, like)
  }
  const w = where.length ? `WHERE ${where.join(' AND ')}` : ''
  const db = useDb()
  const total = (db.prepare(`SELECT COUNT(*) AS n FROM news ${w}`).get(...args) as { n: number }).n
  const rows = db
    .prepare(`SELECT * FROM news ${w} ORDER BY pinned DESC, date DESC LIMIT ? OFFSET ?`)
    .all(...args, Math.min(opts.limit ?? 12, 200), opts.offset ?? 0) as unknown as NewsRow[]
  return { total, rows }
}
export const getNewsBySlug = (slug: string) => useDb().prepare('SELECT * FROM news WHERE slug = ?').get(slug) as NewsRow | undefined
export const getNewsById = (id: number) => useDb().prepare('SELECT * FROM news WHERE id = ?').get(id) as NewsRow | undefined
export const getNewsByTgId = (tg: number) => useDb().prepare('SELECT * FROM news WHERE tg_id = ?').get(tg) as NewsRow | undefined

export function galleryImages(cat?: string) {
  const rows = useDb()
    .prepare(`SELECT id, slug, cat, date, title, gallery FROM news WHERE status = 'published' ${cat ? 'AND cat = ?' : ''} ORDER BY date DESC`)
    .all(...(cat ? [cat] : [])) as unknown as Pick<NewsRow, 'id' | 'slug' | 'cat' | 'date' | 'title' | 'gallery'>[]
  return rows.flatMap((r) =>
    json<GalleryImage[]>(r.gallery, [])
      .filter((g) => !g.doc)
      .map((g, i) => ({ id: `${r.id}-${i}`, src: g.src, thumb: g.thumb, w: g.w, h: g.h, alt: r.title, cat: r.cat, date: r.date, newsSlug: r.slug })),
  )
}

/* ---------- Xodimlar ---------- */
export interface StaffRow {
  id: number
  dept: string
  name: string
  rank: string
  role: string
  exp: number
  days: string
  bio: string
  img: string | null
  sort: number
  visible: number
}
export const staffOut = (r: StaffRow) => ({
  id: r.id,
  dept: r.dept,
  name: r.name,
  rank: json(r.rank, {}),
  role: json(r.role, {}),
  exp: r.exp,
  days: json(r.days, {}),
  bio: json(r.bio, {}),
  img: r.img ?? undefined,
  sort: r.sort,
  visible: !!r.visible,
})
export function listStaff(all = false) {
  return (useDb().prepare(`SELECT * FROM staff ${all ? '' : 'WHERE visible = 1'} ORDER BY sort, id`).all() as unknown as StaffRow[]).map(staffOut)
}

/* ---------- Hujjatlar ---------- */
export interface DocRow {
  id: string
  cat: string
  kind: string
  url: string | null
  number: string | null
  date: string | null
  title: string
  sort: number
  visible: number
}
export const docOut = (r: DocRow) => ({
  id: r.id,
  cat: r.cat,
  kind: r.kind,
  url: r.url ?? undefined,
  number: r.number ?? undefined,
  date: r.date ?? undefined,
  title: json(r.title, {}),
  sort: r.sort,
  visible: !!r.visible,
})
export function listDocuments(all = false) {
  return (useDb().prepare(`SELECT * FROM documents ${all ? '' : 'WHERE visible = 1'} ORDER BY sort, id`).all() as unknown as DocRow[]).map(docOut)
}
