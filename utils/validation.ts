/** Aloqa formasi uchun umumiy validatsiya (client va server). */
export interface ContactPayload {
  name: string
  phone: string
  email?: string
  topic: string
  staff?: string
  message: string
  agree: boolean
}

export const CONTACT_TOPICS = ['admission', 'education', 'appointment', 'other'] as const

export type ContactErrors = Partial<Record<keyof ContactPayload, string>>

export const PHONE_RE = /^\+998 \d{2} \d{3}-\d{2}-\d{2}$/
export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export function validateContact(p: Partial<ContactPayload>): ContactErrors {
  const e: ContactErrors = {}
  const name = (p.name ?? '').trim()
  if (!name) e.name = 'required'
  else if (name.replace(/[^\p{L}]/gu, '').length < 3) e.name = 'name'
  if (!p.phone) e.phone = 'required'
  else if (!PHONE_RE.test(p.phone)) e.phone = 'phone'
  if (p.email && !EMAIL_RE.test(p.email.trim())) e.email = 'email'
  if (!p.topic || !(CONTACT_TOPICS as readonly string[]).includes(p.topic)) e.topic = 'required'
  const msg = (p.message ?? '').trim()
  if (!msg) e.message = 'required'
  else if (msg.length < 10) e.message = 'message'
  if (!p.agree) e.agree = 'agree'
  return e
}

/** Raqamni +998 XX XXX-XX-XX ko'rinishiga keltiradi. */
export function maskPhone(raw: string): string {
  let d = raw.replace(/\D/g, '')
  if (d.startsWith('998')) d = d.slice(3)
  d = d.slice(0, 9)
  let out = '+998'
  if (d.length) out += ' ' + d.slice(0, 2)
  if (d.length > 2) out += ' ' + d.slice(2, 5)
  if (d.length > 5) out += '-' + d.slice(5, 7)
  if (d.length > 7) out += '-' + d.slice(7, 9)
  return out
}
