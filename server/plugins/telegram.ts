/** Server ishga tushganda: baza, admin, Telegram sinxronizatsiyasi */
export default defineNitroPlugin((nitro) => {
  const g = globalThis as { __litseyBoot?: boolean }
  if (g.__litseyBoot) return
  g.__litseyBoot = true

  useDb()
  ensureBootstrapAdmin()

  const cfg = tgConfig()
  if (process.env.TELEGRAM_SYNC === 'off') return

  // Zaxira yo'l + ko'rishlar soni: ochiq sahifa har N soniyada
  const tick = () => pollPreview().catch(() => {})
  setTimeout(tick, 3000)
  const timer = setInterval(tick, cfg.pollSeconds * 1000)

  if (cfg.token) {
    if (cfg.webhookUrl) registerWebhook()
    else startBotPolling()
  } else {
    patchTgStatus({ mode: 'preview', botUsername: undefined })
  }

  nitro.hooks.hook('close', () => {
    clearInterval(timer)
    stopBotPolling()
  })
})
