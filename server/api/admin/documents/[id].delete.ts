export default defineEventHandler(async (event) => {
  await requireAdmin(event)
  const id = String(getRouterParam(event, 'id'))
  const old = useDb().prepare('SELECT url FROM documents WHERE id = ?').get(id) as { url: string | null } | undefined
  if (!old) throw createError({ statusCode: 404 })
  useDb().prepare('DELETE FROM documents WHERE id = ?').run(id)
  await removeUpload(old.url)
  return { ok: true }
})
