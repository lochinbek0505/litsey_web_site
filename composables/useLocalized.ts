export type LocalizedText = string | Partial<Record<'uz' | 'oz' | 'ru' | 'en', string>>

/** Ma'lumotlar (JSON) ichidagi ko'p tilli maydonlarni joriy tilga moslaydi. */
export function useLocalized() {
  const { locale } = useI18n()
  function lt(v: LocalizedText | undefined | null): string {
    if (v == null) return ''
    const loc = locale.value as 'uz' | 'oz' | 'ru' | 'en'
    if (typeof v === 'string') return loc === 'oz' ? latinToCyrillic(v) : v
    if (v[loc]) return v[loc] as string
    if (loc === 'oz' && v.uz) return latinToCyrillic(v.uz)
    return v.uz ?? v.ru ?? v.en ?? ''
  }
  /** Faqat lotin matnlar (yangiliklar, ismlar) — kirill rejimida o'giriladi. */
  function tx(s: string | undefined | null): string {
    if (!s) return ''
    return locale.value === 'oz' ? latinToCyrillic(s) : s
  }
  return { lt, tx, locale }
}

/** Locale fayllaridagi massivlarni oddiy satr/obyektlarga aylantiradi. */
export function useTmList() {
  const { tm, rt } = useI18n()
  const strs = (key: string): string[] => (tm(key) as unknown as unknown[]).map((v) => rt(v as never))
  const objs = <T extends Record<string, string> = Record<string, string>>(key: string): T[] =>
    (tm(key) as unknown as Record<string, unknown>[]).map(
      (o) => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, rt(v as never)])) as T,
    )
  return { strs, objs }
}
