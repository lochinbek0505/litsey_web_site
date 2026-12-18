/** Tahrirlash. edited=1 — keyingi Telegram sinxronlari bu postning matnini o'zgartirmaydi */
export default defineEventHandler(async (event) => {
  await requireAdmin(event)
  const id = idParam(event)
  const row = getNewsById(id)
  if (!row) throw createError({ statusCode: 404 })
  const b = await readBody<Record<string, unknown>>(event)
  const db = useDb()

  // Tezkor amallar: faqat status yoki pinned
  if (Object.keys(b).every((k) => k === 'status' || k === 'pinned')) {
    const status = 'status' in b ? oneOf(b.status, ['published', 'hidden'] as const, 'published') : row.status
    const pinned = 'pinned' in b ? (b.pinned ? 1 : 0) : row.pinned
    db.prepare(`UPDATE news SET status = ?, pinned = ?, updated_at = strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE id = ?`).run(status, pinned, id)
  } else {
    const n = readNewsInput(b)
    db.prepare(
      `UPDATE news SET cat = ?, date = ?, img = ?, thumb = ?, cover_is_doc = ?, gallery = ?, title = ?, excerpt = ?, body = ?, status = ?, pinned = ?, edited = 1,
       updated_at = strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE id = ?`,
    ).run(n.cat, n.date, n.cover?.src ?? null, n.cover?.thumb ?? null, n.cover?.doc ? 1 : 0, JSON.stringify(n.gallery), n.title, n.excerpt, JSON.stringify(n.body), n.status, n.pinned, id)
  }
  const next = getNewsById(id)!
  emitNews({ type: 'updated', id, slug: next.slug, title: next.title, cat: next.cat })
  return { ok: true }
})
