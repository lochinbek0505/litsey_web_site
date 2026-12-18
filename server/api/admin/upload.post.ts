/** Fayl yuklash: ?type=image (yangilik rasmi), site (sayt rasmi), portrait (xodim), pride (bitiruvchi), pdf (hujjat) */
export default defineEventHandler(async (event) => {
  await requireAdmin(event)
  const type = getQuery(event).type
  const parts = (await readMultipartFormData(event)) ?? []
  const files = parts.filter((p) => p.name === 'file' && p.data?.length)
  if (!files.length) throw createError({ statusCode: 400, statusMessage: 'Fayl topilmadi' })
  const MAX = 15 * 1024 * 1024
  if (files.some((f) => f.data.length > MAX)) throw createError({ statusCode: 413, statusMessage: 'Fayl 15 MB dan katta' })

  if (type === 'pdf') return { url: await savePdf(files[0]!.data, files[0]!.filename?.replace(/\.pdf$/i, '') ?? 'doc') }
  if (type === 'portrait') return { url: await savePortrait(files[0]!.data, 'staff') }
  if (type === 'pride') return { url: await savePortrait(files[0]!.data, 'pride') }
  if (type === 'site') return { images: [await saveImage(files[0]!.data, 'site', `s${Date.now().toString(36)}`)] }
  const base = `m${Date.now().toString(36)}`
  const out = []
  for (let i = 0; i < Math.min(files.length, 20); i++) {
    try {
      out.push(await saveImage(files[i]!.data, 'news', `${base}-${i + 1}`))
    } catch {
      throw createError({ statusCode: 422, statusMessage: `${files[i]!.filename}: rasm formati qo'llab-quvvatlanmaydi` })
    }
  }
  return { images: out }
})
