import uzBase from '../../locales/uz-Latn.json'
import ruBase from '../../locales/ru.json'
import enBase from '../../locales/en.json'
import { latinToCyrillic } from '../../utils/translit'

/**
 * Sayt matnlarini admin paneldan o'zgartirish. Asosiy matnlar locales/*.json da;
 * o'zgartirilgan bo'limlar bazada `texts:<til>` sifatida saqlanadi va yuklashda ustiga qo'yiladi.
 * Kirill (oz) — o'zbek lotin matnidan avtomatik.
 */
export const TEXT_LANGS = ['uz', 'ru', 'en'] as const
export type TextLang = (typeof TEXT_LANGS)[number]
export const TEXT_BASE: Record<TextLang, Record<string, unknown>> = { uz: uzBase, ru: ruBase, en: enBase }

export function getTextOverrides(lang: TextLang) {
  return getSetting<Record<string, unknown>>(`texts:${lang}`, {})
}

function cyr(v: unknown): unknown {
  if (typeof v === 'string') return latinToCyrillic(v).replace(/литсей/g, 'лицей').replace(/Литсей/g, 'Лицей')
  if (Array.isArray(v)) return v.map(cyr)
  if (v && typeof v === 'object') return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, cyr(x)]))
  return v
}
/** Ommaviy: joriy til uchun o'zgartirilgan bo'limlar */
export function overridesFor(locale: string) {
  if (locale === 'oz') return cyr(getTextOverrides('uz')) as Record<string, unknown>
  return (TEXT_LANGS as readonly string[]).includes(locale) ? getTextOverrides(locale as TextLang) : {}
}

/** Bo'lim tuzilmasi asl matn bilan bir xil bo'lishi shart (kalitlar, turlar) */
function conform(base: unknown, v: unknown, path: string): unknown {
  if (typeof base === 'string') {
    if (typeof v !== 'string') throw createError({ statusCode: 422, statusMessage: `${path}: matn kutilgan` })
    return v.slice(0, 5000)
  }
  if (Array.isArray(base)) {
    if (!Array.isArray(v)) throw createError({ statusCode: 422, statusMessage: `${path}: ro'yxat kutilgan` })
    const tpl = base[0]
    return v.slice(0, 60).map((x, i) => (tpl === undefined ? String(x) : conform(tpl, x, `${path}[${i}]`)))
  }
  if (base && typeof base === 'object') {
    if (!v || typeof v !== 'object' || Array.isArray(v)) throw createError({ statusCode: 422, statusMessage: `${path}: obyekt kutilgan` })
    return Object.fromEntries(Object.keys(base).map((k) => [k, k in (v as object) ? conform((base as Record<string, unknown>)[k], (v as Record<string, unknown>)[k], `${path}.${k}`) : (base as Record<string, unknown>)[k]]))
  }
  return base
}

export function saveSection(section: string, values: Partial<Record<TextLang, unknown>>) {
  if (!(section in uzBase)) throw createError({ statusCode: 404, statusMessage: 'Bo\'lim topilmadi' })
  for (const lang of TEXT_LANGS) {
    if (!(lang in values)) continue
    const clean = conform(TEXT_BASE[lang][section], values[lang], section)
    setSetting(`texts:${lang}`, { ...getTextOverrides(lang), [section]: clean })
  }
}
export function resetSection(section: string) {
  for (const lang of TEXT_LANGS) {
    setSetting(`texts:${lang}`, Object.fromEntries(Object.entries(getTextOverrides(lang)).filter(([k]) => k !== section)))
  }
}
