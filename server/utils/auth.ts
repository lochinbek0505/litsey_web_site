import { randomBytes, scrypt as _scrypt, timingSafeEqual } from 'node:crypto'
import { existsSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { resolve } from 'node:path'
import { promisify } from 'node:util'
import type { H3Event } from 'h3'

const scrypt = promisify(_scrypt) as (pw: string, salt: Buffer, len: number) => Promise<Buffer>

/** Format: scrypt$<salt base64>$<hash base64> */
export async function hashPassword(pw: string) {
  const salt = randomBytes(16)
  const hash = await scrypt(pw, salt, 64)
  return `scrypt$${salt.toString('base64')}$${hash.toString('base64')}`
}
export async function verifyPassword(pw: string, stored: string) {
  const [alg, s, h] = stored.split('$')
  if (alg !== 'scrypt' || !s || !h) return false
  const expected = Buffer.from(h, 'base64')
  const got = await scrypt(pw, Buffer.from(s, 'base64'), expected.length)
  return timingSafeEqual(got, expected)
}

/** Sessiya kaliti: NUXT_SESSION_PASSWORD (≥32 belgi) yoki DATA_DIR/session.key (avtomatik yaratiladi) */
function sessionPassword() {
  const env = process.env.NUXT_SESSION_PASSWORD
  if (env && env.length >= 32) return env
  const file = resolve(dataDir(), 'session.key')
  if (!existsSync(file)) {
    mkdirSync(dataDir(), { recursive: true })
    writeFileSync(file, randomBytes(32).toString('hex'), { mode: 0o600 })
  }
  return readFileSync(file, 'utf8').trim()
}

interface AdminSession {
  uid?: number
  username?: string
}
export function adminSession(event: H3Event) {
  return useSession<AdminSession>(event, {
    name: 'litsey_admin',
    password: sessionPassword(),
    maxAge: 60 * 60 * 12,
    cookie: { httpOnly: true, sameSite: 'lax', secure: !import.meta.dev && process.env.COOKIE_SECURE !== 'false', path: '/' },
  })
}

/** Admin API'lari uchun: sessiya + (o'zgartiruvchi so'rovlarda) Origin tekshiruvi */
export async function requireAdmin(event: H3Event) {
  const method = event.method
  if (method !== 'GET' && method !== 'HEAD') {
    const origin = getHeader(event, 'origin')
    const host = getRequestHost(event, { xForwardedHost: true })
    if (origin && new URL(origin).host !== host) throw createError({ statusCode: 403, statusMessage: 'Origin mos emas' })
  }
  const s = await adminSession(event)
  if (!s.data.uid) throw createError({ statusCode: 401, statusMessage: 'Avtorizatsiya talab qilinadi' })
  return s.data as Required<AdminSession>
}

/** ADMIN_USERNAME + ADMIN_PASSWORD — adminlar jadvali bo'sh bo'lsa birinchi adminni yaratadi */
export async function ensureBootstrapAdmin() {
  const db = useDb()
  const n = (db.prepare('SELECT COUNT(*) AS n FROM admins').get() as { n: number }).n
  const u = process.env.ADMIN_USERNAME
  const p = process.env.ADMIN_PASSWORD
  if (n > 0) return
  if (!u || !p) {
    console.warn('[admin] Admin yo\'q. .env faylida ADMIN_USERNAME va ADMIN_PASSWORD ni belgilang.')
    return
  }
  if (p.length < 10) {
    console.warn('[admin] ADMIN_PASSWORD kamida 10 belgidan iborat bo\'lishi kerak.')
    return
  }
  db.prepare('INSERT INTO admins (username, pass_hash) VALUES (?, ?)').run(u, await hashPassword(p))
  console.log(`[admin] Birinchi admin yaratildi: ${u}`)
}
