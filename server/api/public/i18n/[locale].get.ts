/** Admin paneldan o'zgartirilgan matnlar (asosiy locale fayl ustiga qo'yiladi) */
export default defineEventHandler((event) => {
  setHeader(event, 'cache-control', 'no-store')
  return overridesFor(String(getRouterParam(event, 'locale')))
})
