const LOCALE_TAG: Record<string, string> = { uz: 'uz-Latn-UZ', oz: 'uz-Cyrl-UZ', ru: 'ru-RU', en: 'en-GB' }

const UZ_MONTHS = ['yanvar', 'fevral', 'mart', 'aprel', 'may', 'iyun', 'iyul', 'avgust', 'sentabr', 'oktabr', 'noyabr', 'dekabr']

export function formatDate(iso: string | null | undefined, locale: string): string {
  if (!iso) return ''
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return ''
  if (locale === 'uz' || locale === 'oz') {
    // Intl uz lokali brauzerlarda turlicha, shuning uchun qo'lda
    const s = `${d.getDate()}-${UZ_MONTHS[d.getMonth()]}, ${d.getFullYear()}`
    return locale === 'oz' ? latinToCyrillic(s) : s
  }
  return new Intl.DateTimeFormat(LOCALE_TAG[locale] ?? 'en-GB', { day: 'numeric', month: 'long', year: 'numeric' }).format(d)
}

export function formatNumber(n: number, locale: string): string {
  return new Intl.NumberFormat(LOCALE_TAG[locale] === 'en-GB' ? 'en-GB' : 'ru-RU').format(n).replace(/\u00a0|\u202f/g, ' ')
}

export function initials(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase())
    .join('')
}
