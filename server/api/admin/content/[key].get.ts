export default defineEventHandler(async (event) => {
  await requireAdmin(event)
  const key = getRouterParam(event, 'key') as ContentKey
  if (!CONTENT_KEYS.includes(key)) throw createError({ statusCode: 404 })
  return getContent(key)
})
