const PAGES = ['/', '/about', '/education', '/admission', '/staff', '/news', '/documents', '/documents/ariza', '/gallery', '/library', '/contact']
const LOCALES = [
  { code: 'uz', hreflang: 'uz-Latn', prefix: '' },
  { code: 'oz', hreflang: 'uz-Cyrl', prefix: '/oz' },
  { code: 'ru', hreflang: 'ru', prefix: '/ru' },
  { code: 'en', hreflang: 'en', prefix: '/en' },
]

export default defineEventHandler((event) => {
  const base = useRuntimeConfig().public.siteUrl as string
  const paths = [
    ...PAGES.map((p) => ({ p, lastmod: undefined as string | undefined })),
    ...listNews({ limit: 200 }).rows.map((n) => ({ p: `/news/${n.slug}`, lastmod: n.date?.slice(0, 10) })),
  ]
  const loc = (prefix: string, p: string) => `${base}${prefix}${p === '/' && prefix ? '' : p}`
  const urls = paths.flatMap(({ p, lastmod }) =>
    LOCALES.map(
      (l) => `  <url>
    <loc>${loc(l.prefix, p)}</loc>${lastmod ? `\n    <lastmod>${lastmod}</lastmod>` : ''}
${LOCALES.map((a) => `    <xhtml:link rel="alternate" hreflang="${a.hreflang}" href="${loc(a.prefix, p)}"/>`).join('\n')}
  </url>`,
    ),
  )
  setHeader(event, 'content-type', 'application/xml; charset=utf-8')
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join('\n')}
</urlset>
`
})
