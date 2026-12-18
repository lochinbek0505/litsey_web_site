export default defineEventHandler(async (event) => {
  await requireAdmin(event)
  const d = readDocInput(await readBody(event))
  const id = `d${Date.now().toString(36)}`
  useDb()
    .prepare('INSERT INTO documents (id, cat, kind, url, number, date, title, sort, visible) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)')
    .run(id, d.cat, d.kind, d.url, d.number, d.date, d.title, d.sort, d.visible)
  return { id }
})
