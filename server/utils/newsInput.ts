import slugify from 'slugify'

/** Admin formasidan kelgan yangilik maydonlari */
export function readNewsInput(b: Record<string, unknown>) {
  const title = str(b.title, 160)
  if (title.length < 5) throw createError({ statusCode: 422, statusMessage: 'Sarlavha kamida 5 belgi' })
  const body = (Array.isArray(b.body) ? b.body : String(b.body ?? '').split(/\n+/)).map((p) => str(p, 4000)).filter(Boolean)
  const gallery = (Array.isArray(b.gallery) ? b.gallery : [])
    .filter((g): g is GalleryImage => !!g && typeof g === 'object' && typeof (g as GalleryImage).src === 'string' && (g as GalleryImage).src.startsWith('/'))
    .map((g) => ({ src: g.src, thumb: g.thumb || g.src, w: int(g.w, 1, 10000) || 1200, h: int(g.h, 1, 10000) || 800, ...(g.doc && { doc: true }) }))
  const cover = typeof b.img === 'string' && gallery.some((g) => g.src === b.img) ? gallery.find((g) => g.src === b.img)! : gallery.find((g) => !g.doc) ?? gallery[0]
  const date = str(b.date, 40)
  return {
    title,
    cat: oneOf(b.cat, NEWS_CATS, 'events'),
    excerpt: str(b.excerpt, 300),
    body,
    gallery,
    cover,
    date: date && !Number.isNaN(Date.parse(date)) ? new Date(date).toISOString() : new Date().toISOString(),
    status: oneOf(b.status, ['published', 'hidden'] as const, 'published'),
    pinned: b.pinned ? 1 : 0,
  }
}
export const makeSlug = (title: string) =>
  `${slugify(title, { lower: true, strict: true, locale: 'uz' }).slice(0, 60).replace(/-+$/, '') || 'yangilik'}-${Date.now().toString(36)}`
