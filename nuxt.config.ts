// https://nuxt.com/docs/api/configuration/nuxt-config
const SITE_URL = process.env.NUXT_PUBLIC_SITE_URL || 'https://samlitsey-iiv.uz'

export default defineNuxtConfig({
  compatibilityDate: '2025-07-01',
  devtools: { enabled: false },
  modules: ['@nuxtjs/tailwindcss', '@nuxtjs/i18n', '@nuxt/image', '@vueuse/nuxt', '@nuxt/eslint'],
  css: ['~/assets/css/main.css'],
  components: [{ path: '~/components', pathPrefix: false }],

  runtimeConfig: {
    public: { siteUrl: SITE_URL },
  },

  app: {
    pageTransition: { name: 'page', mode: 'out-in' },
    head: {
      htmlAttrs: { lang: 'uz' },
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'theme-color', content: '#13202E' },
      ],
      link: [
        { rel: 'icon', type: 'image/jpeg', href: '/logo.jpg' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Playfair+Display:ital,wght@0,600;1,400;1,600&display=swap&subset=latin,cyrillic',
        },
      ],
    },
  },

  i18n: {
    restructureDir: false,
    langDir: 'locales',
    defaultLocale: 'uz',
    strategy: 'prefix_except_default',
    baseUrl: SITE_URL,
    lazy: true,
    detectBrowserLanguage: false,
    bundle: { optimizeTranslationDirective: false },
    locales: [
      { code: 'uz', language: 'uz-Latn-UZ', name: "O'z", files: ['uz-Latn.json', 'overrides.ts'] },
      { code: 'oz', language: 'uz-Cyrl-UZ', name: 'Ўз', files: ['uz-Cyrl.json', 'overrides.ts'] },
      { code: 'ru', language: 'ru-RU', name: 'Ру', files: ['ru.json', 'overrides.ts'] },
      { code: 'en', language: 'en-US', name: 'En', files: ['en.json', 'overrides.ts'] },
    ],
  },

  image: {
    format: ['webp'],
    quality: 80,
  },

  tailwindcss: {
    cssPath: false,
  },

  routeRules: {
    '/admin/**': { ssr: false, headers: { 'x-robots-tag': 'noindex, nofollow', 'cache-control': 'no-store' } },
    '/admin': { ssr: false, headers: { 'x-robots-tag': 'noindex, nofollow', 'cache-control': 'no-store' } },
    '/api/admin/**': { headers: { 'cache-control': 'no-store' } },
    '/img/**': { headers: { 'cache-control': 'public, max-age=2592000' } },
    '/_ipx/**': { headers: { 'cache-control': 'public, max-age=2592000' } },
  },

  eslint: {
    config: { stylistic: false },
  },
})
