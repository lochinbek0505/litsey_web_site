export default defineEventHandler((event) => {
  setHeader(event, 'cache-control', 'no-store')
  const row = getNewsBySlug(getRouterParam(event, 'slug') ?? '')
  if (!row || row.status !== 'published') throw createError({ statusCode: 404, statusMessage: 'News not found' })
  const db = useDb()
  const related = db
    .prepare(`SELECT * FROM news WHERE status = 'published' AND id != ? ORDER BY (cat = ?) DESC, date DESC LIMIT 3`)
    .all(row.id, row.cat) as unknown as NewsRow[]
  return { item: newsFull(row), related: related.map(newsCard) }
})
