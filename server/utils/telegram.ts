import * as cheerio from 'cheerio'
import slugify from 'slugify'

/**
 * Telegram kanal → sayt yangiliklari.
 *  1) Bot API (TELEGRAM_BOT_TOKEN): webhook yoki long-polling — post soniyalar ichida saytga tushadi.
 *  2) Ochiq web-preview (t.me/s/<kanal>) — har TELEGRAM_POLL_SECONDS da tekshiriladi (zaxira + ko'rishlar soni).
 */
const UA = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124 Safari/537.36'

export function tgConfig() {
  return {
    channel: (process.env.TELEGRAM_CHANNEL || 'IIVsamAl').replace(/^@/, ''),
    token: process.env.TELEGRAM_BOT_TOKEN || '',
    webhookUrl: process.env.TELEGRAM_WEBHOOK_URL || '',
    webhookSecret: process.env.TELEGRAM_WEBHOOK_SECRET || '',
    pollSeconds: Math.max(15, Number(process.env.TELEGRAM_POLL_SECONDS || 30)),
  }
}

export interface TgStatus {
  mode: 'bot-webhook' | 'bot-polling' | 'preview'
  botUsername?: string
  lastPreviewAt?: string
  lastBotUpdateAt?: string
  lastPostAt?: string
  lastError?: string
  lastErrorAt?: string
  imported?: number
}
export const getTgStatus = () => getSetting<TgStatus>('tg_status', { mode: 'preview' })
export function patchTgStatus(p: Partial<TgStatus>) {
  setSetting('tg_status', { ...getTgStatus(), ...p })
}
function fail(where: string, e: unknown) {
  const msg = `${where}: ${e instanceof Error ? e.message : String(e)}`
  console.warn(`[telegram] ${msg}`)
  patchTgStatus({ lastError: msg, lastErrorAt: new Date().toISOString() })
}

/* ================= Matnni qayta ishlash ================= */
const CATEGORY_RULES = [
  { cat: 'sport', re: /#sport|sport|musobaqa|futbol|voleybol|kurash|chempion|turnir|shaxmat|спорт|соревнов/i },
  { cat: 'notice', re: /#e.?lon|e[ʼ'‘’`]?lon\b|diqqat|uchrashuv|yig[ʼ'‘’`]ilish|vakant|объявлен|встреч/i },
  { cat: 'edu', re: /#ta.?lim|olimpiada|dars|imtihon|sertifikat|bilimdon|zakovat|kutubxona|kitob|seminar|олимпиад|урок/i },
  { cat: 'events', re: /#tadbir|tadbir|bayram|marosim|tantana|bayrog|праздн|мероприят/i },
]
export function categorize(title: string, text: string) {
  const tags = (text.match(/#\S+/g) || []).join(' ')
  for (const src of [tags, title, text]) {
    if (!src) continue
    for (const { cat, re } of CATEGORY_RULES) if (re.test(src)) return cat
  }
  return 'events'
}
// Kanal ba'zan turkcha harflardan foydalanadi (ö, ş, ç, ğ)
const normalizeUz = (s: string) =>
  s.replace(/ö/g, 'o‘').replace(/Ö/g, 'O‘').replace(/ğ/g, 'g‘').replace(/Ğ/g, 'G‘').replace(/ş/g, 'sh').replace(/Ş/g, 'Sh').replace(/ç/g, 'ch').replace(/Ç/g, 'Ch').replace(/[ʻ`]/g, '‘')
const stripDecor = (l: string) =>
  l.replace(/\p{Extended_Pictographic}|\u{FE0F}|\u{200D}|[\u{1F1E6}-\u{1F1FF}]/gu, '').replace(/#\S+/g, '').replace(/\s+/g, ' ').trim()
const BOILERPLATE = /^(kanalimizga qo[ʼ'‘’`]?shiling|batafsil|👇|https?:\/\/t\.me\/\S+$)/i
const PROPER = ['IIV', 'O‘zbekiston', 'Samarqand', 'Osiyo', 'Toshkent', 'Namangon', 'Zakovat', 'Pushkin', 'Konstitutsiya', 'Respublika', 'XV', 'OITS', 'ITK', 'IELTS', 'CEFR']
function sentenceCase(line: string) {
  const letters = line.replace(/[^\p{L}]/gu, '')
  const upper = letters.replace(/[^\p{Lu}]/gu, '')
  if (letters.length < 4 || upper.length / letters.length < 0.7) return line
  let s = line.toLocaleLowerCase('uz')
  s = s.replace(/(^|[.!?]\s+|[“"«]\s*)(\p{L})/gu, (_, a, b) => a + b.toLocaleUpperCase('uz'))
  for (const w of PROPER) s = s.replace(new RegExp(`(^|[^\\p{L}])${w}(?=[^\\p{L}]|ga|da|ning|$)`, 'giu'), (_, a) => a + w)
  return s
}
function truncate(s: string, n: number) {
  if (s.length <= n) return s
  const cut = s.slice(0, n - 1)
  return cut.slice(0, Math.max(cut.lastIndexOf(' '), n * 0.6)).trim() + '…'
}
export function parseViews(s: string) {
  const m = s.trim().match(/([\d.,]+)\s*([KM]?)/i)
  if (!m) return 0
  const n = parseFloat(m[1]!.replace(',', '.'))
  return Math.round(n * (m[2]!.toUpperCase() === 'K' ? 1e3 : m[2]!.toUpperCase() === 'M' ? 1e6 : 1))
}

/** Post matnidan sarlavha, qisqa matn, asosiy matn va kategoriya */
export function deriveText(raw: string, tgId: number) {
  const text = normalizeUz(raw.replace(/\u00a0/g, ' '))
  const lines = text
    .split('\n')
    .map(stripDecor)
    .filter((l) => l.length > 3 && !BOILERPLATE.test(l))
  let head = sentenceCase(lines[0] || `Yangilik #${tgId}`).replace(/[!.]{2,}$/, '!')
  let rest = lines.slice(1)
  if (head.length < 26 && rest[0]) {
    head = `${head}${/[!?.]$/.test(head) ? '' : ':'} ${sentenceCase(rest[0])}`
    rest = rest.slice(1)
  }
  const title = truncate(head, 90)
  const body = text
    .split(/\n+/)
    .map((s) => s.replace(/\s+/g, ' ').trim())
    .filter((s) => s && !BOILERPLATE.test(stripDecor(s)) && stripDecor(s).length > 1)
    .map((s, i) => (i === 0 ? sentenceCase(s) : s))
    .filter((s, i) => i > 1 || !head.toLocaleLowerCase('uz').includes(normalizeUz(stripDecor(s)).toLocaleLowerCase('uz').slice(0, 40)))
  if (!body.length && title !== head) body.push(head)
  const excerpt = rest.length ? truncate(rest.join(' '), 160) : ''
  const slug = `${slugify(title, { lower: true, strict: true, locale: 'uz' }).slice(0, 60).replace(/-+$/, '')}-${tgId}`
  return { title, excerpt, body, cat: categorize(title, text), slug }
}

/* ================= Bazaga yozish ================= */
export interface IncomingPost {
  tgId: number
  date: string
  views?: number
  text: string
  photos: Array<() => Promise<Buffer>>
}

const inFlight = new Set<number>()

/** Yangi postni qo'shadi yoki mavjudini yangilaydi. Admin tahrirlagan postning matni o'zgartirilmaydi. */
export async function upsertPost(p: IncomingPost): Promise<'created' | 'updated' | 'skipped'> {
  const text = p.text.trim()
  if (!text && !p.photos.length) return 'skipped'
  if (inFlight.has(p.tgId)) return 'skipped'
  inFlight.add(p.tgId)
  try {
    const db = useDb()
    const existing = getNewsByTgId(p.tgId)
    const { channel } = tgConfig()
    const d = deriveText(text, p.tgId)

    if (existing) {
      if (existing.edited) {
        if (p.views && p.views > existing.views) db.prepare('UPDATE news SET views = ? WHERE id = ?').run(p.views, existing.id)
        return 'skipped'
      }
      const changed = existing.title !== d.title || existing.body !== JSON.stringify(d.body)
      db.prepare(
        `UPDATE news SET title = ?, excerpt = ?, body = ?, cat = ?, views = MAX(views, ?), updated_at = strftime('%Y-%m-%dT%H:%M:%fZ','now') WHERE id = ?`,
      ).run(d.title, d.excerpt, JSON.stringify(d.body), d.cat, p.views ?? 0, existing.id)
      if (changed) emitNews({ type: 'updated', id: existing.id, slug: existing.slug, title: d.title, cat: d.cat })
      return changed ? 'updated' : 'skipped'
    }

    const gallery: GalleryImage[] = []
    for (let i = 0; i < p.photos.length; i++) {
      try {
        gallery.push(await saveImage(await p.photos[i]!(), 'tg', `${p.tgId}-${i + 1}`))
      } catch (e) {
        fail(`rasm ${p.tgId}-${i + 1}`, e)
      }
    }
    // Rasmsiz qisqa xabarlar (masalan "Kanalimizga qo'shiling") o'tkazib yuboriladi
    if (!gallery.length && d.body.join(' ').length < 60) return 'skipped'
    const cover = gallery.find((g) => !g.doc) ?? gallery[0]
    const slugTaken = db.prepare('SELECT 1 FROM news WHERE slug = ?').get(d.slug)
    const res = db
      .prepare(
        `INSERT INTO news (tg_id, slug, cat, date, views, img, thumb, cover_is_doc, gallery, title, excerpt, body, source)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      )
      .run(
        p.tgId,
        slugTaken ? `${d.slug}-${Date.now().toString(36)}` : d.slug,
        d.cat,
        p.date,
        p.views ?? 0,
        cover?.src ?? null,
        cover?.thumb ?? null,
        cover?.doc ? 1 : 0,
        JSON.stringify(gallery),
        d.title,
        d.excerpt,
        JSON.stringify(d.body),
        `https://t.me/${channel}/${p.tgId}`,
      )
    const id = Number(res.lastInsertRowid)
    patchTgStatus({ lastPostAt: new Date().toISOString() })
    emitNews({ type: 'created', id, slug: d.slug, title: d.title, cat: d.cat })
    console.log(`[telegram] ✓ yangi post ${p.tgId}: ${d.title.slice(0, 60)}`)
    return 'created'
  } finally {
    inFlight.delete(p.tgId)
  }
}

/* ================= 1) Ochiq web-preview ================= */
async function fetchBuffer(url: string) {
  const res = await fetch(url, { headers: { 'user-agent': UA } })
  if (!res.ok) throw new Error(`HTTP ${res.status}`)
  return Buffer.from(await res.arrayBuffer())
}

interface PreviewPost {
  tgId: number
  date: string
  views: number
  text: string
  photoUrls: string[]
}
async function fetchPreviewPage(before?: number): Promise<PreviewPost[]> {
  const { channel } = tgConfig()
  const url = `https://t.me/s/${channel}${before ? `?before=${before}` : ''}`
  const res = await fetch(url, { headers: { 'user-agent': UA, 'accept-language': 'uz,ru;q=0.8' } })
  if (!res.ok) throw new Error(`HTTP ${res.status}`)
  const $ = cheerio.load(await res.text())
  const posts: PreviewPost[] = []
  $('.tgme_widget_message').each((_, el) => {
    const $el = $(el)
    const tgId = Number(($el.attr('data-post') || '').split('/')[1])
    if (!tgId) return
    const textEl = $el.find('.tgme_widget_message_text').first().clone()
    textEl.find('br').replaceWith('\n')
    const photoUrls: string[] = []
    $el.find('.tgme_widget_message_photo_wrap').each((__, ph) => {
      const m = ($(ph).attr('style') || '').match(/background-image:url\(['"]?([^'")]+)['"]?\)/)
      if (m) photoUrls.push(m[1]!)
    })
    posts.push({
      tgId,
      date: $el.find('time[datetime]').first().attr('datetime') || new Date().toISOString(),
      views: parseViews($el.find('.tgme_widget_message_views').first().text()),
      text: textEl.text().replace(/[ \t]+/g, ' ').replace(/\n{3,}/g, '\n\n').trim(),
      photoUrls,
    })
  })
  return posts.sort((a, b) => b.tgId - a.tgId)
}

const toIncoming = (p: PreviewPost): IncomingPost => ({
  tgId: p.tgId,
  date: p.date,
  views: p.views,
  text: p.text,
  photos: p.photoUrls.map((u) => () => fetchBuffer(u)),
})

/** Oxirgi sahifani tekshiradi: yangi postlarni qo'shadi, ko'rishlar sonini yangilaydi */
export async function pollPreview() {
  try {
    const posts = await fetchPreviewPage()
    let created = 0
    for (const p of posts.reverse()) if ((await upsertPost(toIncoming(p))) === 'created') created++
    patchTgStatus({ lastPreviewAt: new Date().toISOString() })
    return { checked: posts.length, created }
  } catch (e) {
    fail('web-preview', e)
    throw e
  }
}

/** Tarixni import qilish: eski sahifalar bo'ylab `limit` tagacha post */
export async function backfill(limit = 50) {
  let before: number | undefined
  let seen = 0
  let created = 0
  for (let page = 0; page < 30 && seen < limit; page++) {
    const posts = await fetchPreviewPage(before)
    if (!posts.length) break
    for (const p of posts) {
      if (seen >= limit) break
      seen++
      if ((await upsertPost(toIncoming(p))) === 'created') created++
    }
    const min = Math.min(...posts.map((p) => p.tgId))
    if (before === min) break
    before = min
  }
  patchTgStatus({ imported: (getTgStatus().imported ?? 0) + created })
  return { seen, created }
}

/* ================= 2) Bot API ================= */
interface TgPhotoSize {
  file_id: string
  width: number
  height: number
}
interface TgMessage {
  message_id: number
  date: number
  chat: { id: number; username?: string; type: string }
  text?: string
  caption?: string
  photo?: TgPhotoSize[]
  media_group_id?: string
}
export interface TgUpdate {
  update_id: number
  channel_post?: TgMessage
  edited_channel_post?: TgMessage
}

async function botApi<T>(method: string, body?: Record<string, unknown>, signal?: AbortSignal): Promise<T> {
  const { token } = tgConfig()
  const res = await fetch(`https://api.telegram.org/bot${token}/${method}`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(body ?? {}),
    signal,
  })
  const data = (await res.json()) as { ok: boolean; result: T; description?: string }
  if (!data.ok) throw new Error(`${method}: ${data.description}`)
  return data.result
}
async function downloadFile(fileId: string) {
  const { token } = tgConfig()
  const f = await botApi<{ file_path: string }>('getFile', { file_id: fileId })
  return fetchBuffer(`https://api.telegram.org/file/bot${token}/${f.file_path}`)
}

// Albom (media group) bir nechta update bo'lib keladi — 2.5 s yig'ib, bitta yangilik qilamiz
const groups = new Map<string, { msgs: TgMessage[]; timer: ReturnType<typeof setTimeout> }>()

function messageToPost(msgs: TgMessage[]): IncomingPost {
  const sorted = [...msgs].sort((a, b) => a.message_id - b.message_id)
  const first = sorted[0]!
  return {
    tgId: first.message_id,
    date: new Date(first.date * 1000).toISOString(),
    text: sorted.map((m) => m.caption ?? m.text ?? '').find(Boolean) ?? '',
    photos: sorted.filter((m) => m.photo?.length).map((m) => () => downloadFile(m.photo![m.photo!.length - 1]!.file_id)),
  }
}

/** Bitta update'ni qayta ishlaydi (webhook va long-polling uchun umumiy) */
export async function handleUpdate(u: TgUpdate) {
  const msg = u.channel_post ?? u.edited_channel_post
  if (!msg) return
  const { channel } = tgConfig()
  if (msg.chat.username && msg.chat.username.toLowerCase() !== channel.toLowerCase()) return
  patchTgStatus({ lastBotUpdateAt: new Date().toISOString() })

  if (msg.media_group_id) {
    const g = groups.get(msg.media_group_id) ?? { msgs: [], timer: undefined as unknown as ReturnType<typeof setTimeout> }
    clearTimeout(g.timer)
    g.msgs.push(msg)
    g.timer = setTimeout(() => {
      groups.delete(msg.media_group_id!)
      upsertPost(messageToPost(g.msgs)).catch((e) => fail('albom', e))
    }, 2500)
    groups.set(msg.media_group_id, g)
    return
  }
  await upsertPost(messageToPost([msg]))
}

let polling = false
let abort: AbortController | null = null

/** Long-polling: public URL bo'lmagan muhitda ham postlar darhol keladi */
export async function startBotPolling() {
  if (polling) return
  polling = true
  try {
    await botApi('deleteWebhook', { drop_pending_updates: false })
    const me = await botApi<{ username: string }>('getMe')
    patchTgStatus({ mode: 'bot-polling', botUsername: me.username })
  } catch (e) {
    fail('bot', e)
    polling = false
    return
  }
  let offset = getSetting<number>('tg_offset', 0)
  while (polling) {
    try {
      abort = new AbortController()
      const updates = await botApi<TgUpdate[]>('getUpdates', { offset, timeout: 50, allowed_updates: ['channel_post', 'edited_channel_post'] }, abort.signal)
      for (const u of updates) {
        offset = u.update_id + 1
        await handleUpdate(u).catch((e) => fail('update', e))
      }
      if (updates.length) setSetting('tg_offset', offset)
    } catch (e) {
      if (!polling) break
      fail('getUpdates', e)
      await new Promise((r) => setTimeout(r, 5000))
    }
  }
}
export function stopBotPolling() {
  polling = false
  abort?.abort()
}

export async function registerWebhook() {
  const { webhookUrl, webhookSecret } = tgConfig()
  try {
    await botApi('setWebhook', { url: webhookUrl, secret_token: webhookSecret || undefined, allowed_updates: ['channel_post', 'edited_channel_post'] })
    const me = await botApi<{ username: string }>('getMe')
    patchTgStatus({ mode: 'bot-webhook', botUsername: me.username })
  } catch (e) {
    fail('setWebhook', e)
  }
}
