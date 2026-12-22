// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: [
    '@nuxt/content',
    '@unocss/nuxt',
    '@nuxtjs/i18n',
  ],
  i18n: {
    defaultLocale: 'en',
    langDir: 'locales',
    strategy: 'no_prefix',
    locales: [
      { code: 'en', name: 'English', language: 'en-US', file: 'en.json' },
      { code: 'es', name: 'Español', language: 'es-ES', file: 'es.json' },
    ],
    detectBrowserLanguage: {
      useCookie: true,
      cookieKey: 'i18n_redirected', // da un poco igual
    },
  },
  devtools: { enabled: false },
  compatibilityDate: '2024-04-03',
  css: ['@/assets/fonts.css', '@/assets/app.css'],
  app: {
    pageTransition: { name: 'page', mode: 'out-in' },
    rootId: '__lakhesis',
    head: {
      htmlAttrs: {
        class: '',
      },
      titleTemplate: '%s Aexhell',
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: 'Waving the virtual tapestry of the Internet, developing immersive online experiences.' },
        { property: 'og:type', content: 'website' },
        { property: 'og:site_name', content: 'Aexhell' },
        { property: 'og:title', content: 'Aexhell — Web Developer' },
        { property: 'og:description', content: 'Waving the virtual tapestry of the Internet, developing immersive online experiences.' },
        { property: 'og:image', content: '/banner.png' },
        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'twitter:title', content: 'Aexhell — Web Developer' },
        { name: 'twitter:description', content: 'Waving the virtual tapestry of the Internet, developing immersive online experiences.' },
        { name: 'twitter:image', content: '/banner.png' }
      ],
      script: [],
      link: [
        { rel: 'icon', href: '/icon-white.png', type: 'image/png', media: '(prefers-color-scheme: dark)' },
        { rel: 'icon', href: '/icon.png', type: 'image/png', media: '(prefers-color-scheme: light)' }
      ],
      style: [],
      noscript: [
        { children: 'JavaScript is required' }
      ]
    }
  },
})