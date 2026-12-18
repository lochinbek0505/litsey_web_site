export default defineEventHandler((event) => {
  setHeader(event, 'cache-control', 'no-store')
  const q = getQuery(event)
  const { total, rows } = listNews({
    cat: typeof q.cat === 'string' ? q.cat : undefined,
    q: typeof q.q === 'string' ? q.q.slice(0, 80) : undefined,
    limit: Math.max(1, Math.min(60, Number(q.limit) || 12)),
    offset: Math.max(0, Number(q.offset) || 0),
  })
  return { total, items: rows.map(newsCard) }
})
