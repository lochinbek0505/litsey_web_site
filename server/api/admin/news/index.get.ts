export default defineEventHandler(async (event) => {
  await requireAdmin(event)
  const q = getQuery(event)
  const { total, rows } = listNews({
    includeHidden: true,
    status: typeof q.status === 'string' && q.status ? q.status : undefined,
    cat: typeof q.cat === 'string' ? q.cat : undefined,
    q: typeof q.q === 'string' ? q.q : undefined,
    limit: int(q.limit, 1, 100) || 20,
    offset: int(q.offset),
  })
  return { total, items: rows.map((r) => ({ ...newsCard(r), status: r.status, edited: !!r.edited, source: r.source })) }
})
