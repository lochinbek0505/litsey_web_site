import { getTextOverrides } from '../../../utils/texts'

/** Barcha bo'limlar: asl matn va o'zgartirilganlar */
export default defineEventHandler(async (event) => {
  await requireAdmin(event)
  return {
    base: TEXT_BASE,
    overrides: Object.fromEntries(TEXT_LANGS.map((l) => [l, getTextOverrides(l)])),
  }
})
