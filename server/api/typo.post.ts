export default defineEventHandler(async (event) => {
  rateLimit(event, 'typo', 10)
  const body = await readBody<{ text?: string; context?: string; comment?: string; page?: string }>(event)
  const text = String(body?.text ?? '').trim()
  if (!text) throw createError({ statusCode: 422, statusMessage: 'Empty selection' })
  const id = `T-${Date.now().toString(36).toUpperCase()}`
  useDb()
    .prepare('INSERT INTO typos (id, text, context, comment, page, created_at) VALUES (?, ?, ?, ?, ?, ?)')
    .run(id, text.slice(0, 500), String(body?.context ?? '').slice(0, 600), String(body?.comment ?? '').slice(0, 500), String(body?.page ?? '').slice(0, 300), new Date().toISOString())
  return { ok: true, id }
})
