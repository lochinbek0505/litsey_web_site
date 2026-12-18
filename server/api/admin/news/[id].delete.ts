export default defineEventHandler(async (event) => {
  await requireAdmin(event)
  const id = idParam(event)
  const row = getNewsById(id)
  if (!row) throw createError({ statusCode: 404 })
  // Telegram'dan kelgan post qayta import qilinmasligi uchun o'chirish o'rniga yashiriladi
  if (row.tg_id) {
    useDb().prepare(`UPDATE news SET status = 'deleted', edited = 1 WHERE id = ?`).run(id)
  } else {
    useDb().prepare('DELETE FROM news WHERE id = ?').run(id)
    for (const g of JSON.parse(row.gallery || '[]') as GalleryImage[]) {
      await removeUpload(g.src)
      await removeUpload(g.thumb)
    }
  }
  emitNews({ type: 'deleted', id })
  return { ok: true }
})
