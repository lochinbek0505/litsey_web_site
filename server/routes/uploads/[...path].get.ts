import { createReadStream } from 'node:fs'
import { stat } from 'node:fs/promises'
import { extname } from 'node:path'

const TYPES: Record<string, string> = { '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.pdf': 'application/pdf' }

/** /uploads/** — yuklangan fayllarni beradi */
export default defineEventHandler(async (event) => {
  const rel = decodeURIComponent(getRouterParam(event, 'path') ?? '')
  const file = safeUploadPath(rel)
  const type = TYPES[extname(rel).toLowerCase()]
  if (!file || !type) throw createError({ statusCode: 404 })
  const st = await stat(file).catch(() => null)
  if (!st?.isFile()) throw createError({ statusCode: 404 })
  setHeaders(event, {
    'content-type': type,
    'content-length': st.size,
    'cache-control': 'public, max-age=2592000, immutable',
    'x-content-type-options': 'nosniff',
  })
  return sendStream(event, createReadStream(file))
})
