export default defineEventHandler(async (event) => {
  const me = await requireAdmin(event)
  const body = await readBody<{ current?: string; next?: string }>(event)
  const row = useDb().prepare('SELECT pass_hash FROM admins WHERE id = ?').get(me.uid) as { pass_hash: string } | undefined
  if (!row || !(await verifyPassword(String(body?.current ?? ''), row.pass_hash))) throw createError({ statusCode: 422, statusMessage: 'Joriy parol noto\'g\'ri' })
  const next = String(body?.next ?? '')
  if (next.length < 10) throw createError({ statusCode: 422, statusMessage: 'Yangi parol kamida 10 belgi bo\'lsin' })
  useDb().prepare('UPDATE admins SET pass_hash = ? WHERE id = ?').run(await hashPassword(next), me.uid)
  return { ok: true }
})
