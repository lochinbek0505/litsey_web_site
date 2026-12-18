export default defineEventHandler(async (event) => {
  await requireAdmin(event)
  const row = getNewsById(idParam(event))
  if (!row) throw createError({ statusCode: 404 })
  return { ...newsFull(row), edited: !!row.edited }
})
