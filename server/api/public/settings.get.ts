/** Saytning tuzilmali kontenti (sozlamalar, statistika, bitiruvchilar va h.k.) */
export default defineEventHandler((event) => {
  setHeader(event, 'cache-control', 'no-store')
  return allContent()
})
