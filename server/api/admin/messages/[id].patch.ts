export default defineEventHandler(async (event) => {
  await requireAdmin(event)
  const b = await readBody<{ status?: string }>(event)
  const res = useDb().prepare('UPDATE messages SET status = ? WHERE id = ?').run(oneOf(b?.status, ['new', 'read', 'done'] as const, 'read'), String(getRouterParam(event, 'id')))
  if (!res.changes) throw createError({ statusCode: 404 })
  return { ok: true }
})
