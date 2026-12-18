export default defineEventHandler(async (event) => {
  await requireAdmin(event)
  const res = useDb().prepare('DELETE FROM messages WHERE id = ?').run(String(getRouterParam(event, 'id')))
  if (!res.changes) throw createError({ statusCode: 404 })
  return { ok: true }
})
