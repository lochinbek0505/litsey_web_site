import { validateContact, type ContactPayload } from '../../utils/validation'

export default defineEventHandler(async (event) => {
  rateLimit(event, 'contact')
  const body = await readBody<Partial<ContactPayload>>(event)
  if (!body || typeof body !== 'object') throw createError({ statusCode: 400, statusMessage: 'Bad request' })

  const errors = validateContact(body)
  if (Object.keys(errors).length) throw createError({ statusCode: 422, statusMessage: 'Validation failed', data: errors })

  const id = `M-${Date.now().toString(36).toUpperCase()}`
  useDb()
    .prepare('INSERT INTO messages (id, name, phone, email, topic, staff, message, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)')
    .run(
      id,
      String(body.name).trim().slice(0, 80),
      String(body.phone),
      body.email ? String(body.email).trim().slice(0, 120) : null,
      String(body.topic),
      body.staff ? String(body.staff).slice(0, 10) : null,
      String(body.message).trim().slice(0, 2000),
      new Date().toISOString(),
    )
  return { ok: true, id }
})
