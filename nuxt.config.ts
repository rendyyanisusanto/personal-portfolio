// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2024-04-03',
  srcDir: '.',
  devtools: { enabled: true },
  components: [
    {
      path: '~/components',
      pathPrefix: false,
    },
  ],
  modules: [
    '@nuxtjs/tailwindcss',
    '@nuxtjs/supabase',
    '@nuxt/icon',
    '@nuxtjs/google-fonts'
  ],
  supabase: {
    redirectOptions: {
      login: '/admin/login',
      callback: '/admin/confirm',
      exclude: ['/', '/portfolio/*', '/insights/*', '/portfolio', '/insights'],
    }
  },
  googleFonts: {
    families: {
      Inter: [400, 500, 600, 700],
      Outfit: [400, 500, 600, 700, 800]
    }
  },
  css: ['~/assets/css/main.css'],
  app: {
    head: {
      titleTemplate: '%s - Personal Portfolio',
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1' }
      ]
    }
  }
})
