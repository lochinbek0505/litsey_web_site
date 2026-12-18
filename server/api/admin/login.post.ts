export default defineEventHandler(async (event) => {
  rateLimit(event, 'login', 8, 15 * 60_000)
  const body = await readBody<{ username?: string; password?: string }>(event)
  const username = str(body?.username, 60)
  const password = typeof body?.password === 'string' ? body.password.slice(0, 200) : ''
  const row = useDb().prepare('SELECT id, username, pass_hash FROM admins WHERE username = ?').get(username) as
    | { id: number; username: string; pass_hash: string }
    | undefined
  // Login topilmasa ham vaqt bir xil bo'lishi uchun tekshiruv bajariladi
  const ok = row ? await verifyPassword(password, row.pass_hash) : (await hashPassword(password), false)
  if (!ok || !row) throw createError({ statusCode: 401, statusMessage: 'Login yoki parol noto\'g\'ri' })
  const s = await adminSession(event)
  await s.update({ uid: row.id, username: row.username })
  return { ok: true, username: row.username }
})
