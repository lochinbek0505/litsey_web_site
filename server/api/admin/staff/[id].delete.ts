export default defineEventHandler(async (event) => {
  await requireAdmin(event)
  const id = idParam(event)
  const old = useDb().prepare('SELECT img FROM staff WHERE id = ?').get(id) as { img: string | null } | undefined
  if (!old) throw createError({ statusCode: 404 })
  useDb().prepare('DELETE FROM staff WHERE id = ?').run(id)
  await removeUpload(old.img)
  return { ok: true }
})
