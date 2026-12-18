/** Admin paneldan o'zgartirilgan matnlar — asosiy JSON ustiga qo'yiladi (keshlanmaydi) */
export default defineI18nLocale(async (locale) => {
  try {
    return await $fetch<Record<string, unknown>>(`/api/public/i18n/${locale}`)
  } catch {
    return {}
  }
})
