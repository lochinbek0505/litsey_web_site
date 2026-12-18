/** Saytning umumiy dinamik ma'lumoti: so'nggi yangiliklar, xodimlar, hujjatlar */
export default defineEventHandler((event) => {
  setHeader(event, 'cache-control', 'no-store')
  const { rows } = listNews({ limit: 24 })
  return { news: rows.map(newsCard), staff: listStaff(), documents: listDocuments() }
})
