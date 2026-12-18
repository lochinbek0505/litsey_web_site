/** Telegram Bot API webhook: kanalga yangi post qo'yilganda shu yerga keladi */
export default defineEventHandler(async (event) => {
  const { webhookSecret, token } = tgConfig()
  if (!token) throw createError({ statusCode: 404 })
  if (webhookSecret && getHeader(event, 'x-telegram-bot-api-secret-token') !== webhookSecret) throw createError({ statusCode: 401 })
  const update = await readBody<TgUpdate>(event)
  // Telegram tez javob kutadi — qayta ishlash fonda
  handleUpdate(update).catch((e) => console.warn('[telegram] webhook:', e))
  return { ok: true }
})
