export default defineEventHandler(async (event) => {
  await requireAdmin(event)
  const db = useDb()
  const n = (sql: string) => (db.prepare(sql).get() as { n: number }).n
  return {
    news: n(`SELECT COUNT(*) AS n FROM news WHERE status = 'published'`),
    hidden: n(`SELECT COUNT(*) AS n FROM news WHERE status = 'hidden'`),
    fromTelegram: n('SELECT COUNT(*) AS n FROM news WHERE tg_id IS NOT NULL'),
    newMessages: n(`SELECT COUNT(*) AS n FROM messages WHERE status = 'new'`),
    messages: n('SELECT COUNT(*) AS n FROM messages'),
    newTypos: n(`SELECT COUNT(*) AS n FROM typos WHERE status = 'new'`),
    staff: n('SELECT COUNT(*) AS n FROM staff'),
    documents: n('SELECT COUNT(*) AS n FROM documents'),
    telegram: { ...getTgStatus(), channel: tgConfig().channel, pollSeconds: tgConfig().pollSeconds, hasToken: !!tgConfig().token },
    recent: listNews({ limit: 6, includeHidden: true }).rows.map(newsCard),
  }
})
