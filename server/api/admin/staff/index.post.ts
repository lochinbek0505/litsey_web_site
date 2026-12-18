export default defineEventHandler(async (event) => {
  await requireAdmin(event)
  const s = readStaffInput(await readBody(event))
  const res = useDb()
    .prepare('INSERT INTO staff (dept, name, rank, role, exp, days, bio, img, sort, visible) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)')
    .run(s.dept, s.name, s.rank, s.role, s.exp, s.days, s.bio, s.img, s.sort, s.visible)
  return { id: Number(res.lastInsertRowid) }
})
