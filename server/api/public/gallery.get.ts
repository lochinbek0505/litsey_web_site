export default defineEventHandler((event) => {
  setHeader(event, 'cache-control', 'no-store')
  const cat = getQuery(event).cat
  return galleryImages(typeof cat === 'string' && (NEWS_CATS as readonly string[]).includes(cat) ? cat : undefined)
})
