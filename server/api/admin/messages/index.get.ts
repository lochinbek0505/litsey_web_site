export default defineEventHandler(async (event) => {
  await requireAdmin(event)
  const status = getQuery(event).status
  const st = typeof status === 'string' && ['new', 'read', 'done'].includes(status) ? status : null
  return useDb()
    .prepare(`SELECT * FROM messages ${st ? 'WHERE status = ?' : ''} ORDER BY created_at DESC LIMIT 500`)
    .all(...(st ? [st] : []))
})
