import type { H3Event } from 'h3'

const hits = new Map<string, number[]>()

/** Oddiy xotiradagi cheklov: IP boshiga `limit` ta so'rov / `windowMs`. */
export function rateLimit(event: H3Event, key: string, limit = 5, windowMs = 10 * 60_000) {
  const ip = getRequestIP(event, { xForwardedFor: true }) ?? 'unknown'
  const id = `${key}:${ip}`
  const now = Date.now()
  const list = (hits.get(id) ?? []).filter((t) => now - t < windowMs)
  if (list.length >= limit) throw createError({ statusCode: 429, statusMessage: 'Too many requests' })
  list.push(now)
  hits.set(id, list)
}
