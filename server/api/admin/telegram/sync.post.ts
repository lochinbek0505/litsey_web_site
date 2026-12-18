export default defineEventHandler(async (event) => {
  await requireAdmin(event)
  try {
    return await pollPreview()
  } catch (e) {
    throw createError({ statusCode: 502, statusMessage: `Telegram: ${(e as Error).message}` })
  }
})
