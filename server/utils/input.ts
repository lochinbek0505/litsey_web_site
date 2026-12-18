/** Kiruvchi ma'lumotlarni tozalash (admin API) */
export const str = (v: unknown, max = 500) => (typeof v === 'string' ? v.trim().slice(0, max) : '')
export const int = (v: unknown, min = 0, max = 1_000_000) => Math.min(max, Math.max(min, Math.round(Number(v) || 0)))
export const oneOf = <T extends string>(v: unknown, list: readonly T[], fb: T): T => ((list as readonly unknown[]).includes(v) ? (v as T) : fb)
export function localized(v: unknown, max = 2000) {
  const o = (v && typeof v === 'object' ? v : {}) as Record<string, unknown>
  const out: Record<string, string> = {}
  for (const k of ['uz', 'ru', 'en']) if (str(o[k], max)) out[k] = str(o[k], max)
  return out
}
export function idParam(event: Parameters<typeof getRouterParam>[0]) {
  const id = Number(getRouterParam(event, 'id'))
  if (!Number.isInteger(id) || id <= 0) throw createError({ statusCode: 400, statusMessage: 'Noto\'g\'ri ID' })
  return id
}
