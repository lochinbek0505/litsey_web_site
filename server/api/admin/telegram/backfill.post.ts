export default defineEventHandler(async (event) => {
  await requireAdmin(event)
  const b = await readBody<{ limit?: number }>(event)
  try {
    return await backfill(int(b?.limit, 1, 300) || 50)
  } catch (e) {
    throw createError({ statusCode: 502, statusMessage: `Telegram: ${(e as Error).message}` })
  }
})
