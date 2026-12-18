export default defineEventHandler(async (event) => {
  await requireAdmin(event)
  saveSection(String(getRouterParam(event, 'section')), await readBody(event))
  return { ok: true }
})
