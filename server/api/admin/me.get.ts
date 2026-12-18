export default defineEventHandler(async (event) => {
  const s = await adminSession(event)
  if (!s.data.uid) throw createError({ statusCode: 401 })
  return { username: s.data.username }
})
