import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  css: ['~/assets/css/main.css'],

  vite: {
    plugins: [tailwindcss()]
  },

  app: {
    head: {
      htmlAttrs: { lang: 'zh-CN' },
      title: 'Star Music · 开源本地音乐播放器',
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'theme-color', content: '#f1f0f5' },
        { name: 'description', content: 'Star Music 是用 Kotlin 与 Compose 写的开源本地音乐播放器。曲库来自手机本地，也可以来自你自己的 WebDAV 或 Navidrome。' }
      ],
      link: [{ rel: 'icon', type: 'image/png', href: '/icon.png' }]
    }
  },

  routeRules: {
    '/': { prerender: true }
  },

  compatibilityDate: '2026-12-01'
})
