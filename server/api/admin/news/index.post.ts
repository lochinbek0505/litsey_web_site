/** Qo'lda yangilik qo'shish (Telegram'siz) */
export default defineEventHandler(async (event) => {
  await requireAdmin(event)
  const n = readNewsInput(await readBody(event))
  const slug = makeSlug(n.title)
  const res = useDb()
    .prepare(
      `INSERT INTO news (slug, cat, date, img, thumb, cover_is_doc, gallery, title, excerpt, body, status, pinned, edited)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1)`,
    )
    .run(slug, n.cat, n.date, n.cover?.src ?? null, n.cover?.thumb ?? null, n.cover?.doc ? 1 : 0, JSON.stringify(n.gallery), n.title, n.excerpt, JSON.stringify(n.body), n.status, n.pinned)
  const id = Number(res.lastInsertRowid)
  if (n.status === 'published') emitNews({ type: 'created', id, slug, title: n.title, cat: n.cat })
  return { id, slug }
})
