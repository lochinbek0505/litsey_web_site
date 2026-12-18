export default defineEventHandler(async (event) => {
  await requireAdmin(event)
  resetSection(String(getRouterParam(event, 'section')))
  return { ok: true }
})
