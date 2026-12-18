export default defineEventHandler(async (event) => {
  await requireAdmin(event)
  const id = String(getRouterParam(event, 'id'))
  const old = useDb().prepare('SELECT url FROM documents WHERE id = ?').get(id) as { url: string | null } | undefined
  if (!old) throw createError({ statusCode: 404 })
  const d = readDocInput(await readBody(event))
  useDb()
    .prepare('UPDATE documents SET cat = ?, kind = ?, url = ?, number = ?, date = ?, title = ?, sort = ?, visible = ? WHERE id = ?')
    .run(d.cat, d.kind, d.url, d.number, d.date, d.title, d.sort, d.visible, id)
  if (old.url && old.url !== d.url) await removeUpload(old.url)
  return { ok: true }
})
