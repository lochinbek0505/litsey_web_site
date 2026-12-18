export default defineEventHandler(async (event) => {
  await requireAdmin(event)
  return listDocuments(true)
})
