export default defineEventHandler(async (event) => {
  await requireAdmin(event)
  const id = idParam(event)
  const old = useDb().prepare('SELECT img FROM staff WHERE id = ?').get(id) as { img: string | null } | undefined
  if (!old) throw createError({ statusCode: 404 })
  const s = readStaffInput(await readBody(event))
  useDb()
    .prepare('UPDATE staff SET dept = ?, name = ?, rank = ?, role = ?, exp = ?, days = ?, bio = ?, img = ?, sort = ?, visible = ? WHERE id = ?')
    .run(s.dept, s.name, s.rank, s.role, s.exp, s.days, s.bio, s.img, s.sort, s.visible, id)
  if (old.img && old.img !== s.img) await removeUpload(old.img)
  return { ok: true }
})
