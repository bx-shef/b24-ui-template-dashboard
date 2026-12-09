import simpleIcons from './shared/icons/simple-icons.json'

export default defineNuxtConfig({
  icon: {
    customCollections: [simpleIcons],
    clientBundle: { icons: ['simple-icons:vercel', 'simple-icons:docker'] },
    fallbackToApi: false
  },
  modules: ['@bxshefby/b24ui-nuxt'],
  app: {
    head: {
      htmlAttrs: { lang: 'ru' },
      title: 'Заказы интернет-магазина · Лавка заказов',
      meta: [
        {
          name: 'description',
          content:
            'Рабочее место интернет-магазина с графиком выручки, входящей почтой, клиентской базой и настройками команды.'
        },
        { property: 'og:title', content: 'Заказы интернет-магазина · Лавка заказов' },
        {
          property: 'og:description',
          content:
            'Рабочее место интернет-магазина с графиком выручки, входящей почтой, клиентской базой и настройками команды.'
        },
        { property: 'og:type', content: 'website' },
        { property: 'og:locale', content: 'ru_RU' },
        { property: 'og:site_name', content: 'Лавка заказов' },
        { property: 'og:image', content: 'https://dashboard.templates.bx-shef.by/og.png' },
        { property: 'og:image:width', content: '1200' },
        { property: 'og:image:height', content: '630' },
        { property: 'og:image:alt', content: 'Заказы интернет-магазина — Торговля' },
        { name: 'twitter:card', content: 'summary_large_image' }
      ],
      script: [
        {
          type: 'application/ld+json',
          textContent:
            '{"@context": "https://schema.org", "@type": "WebSite", "name": "Заказы интернет-магазина · Лавка заказов", "url": "https://dashboard.templates.bx-shef.by/", "description": "Рабочее место интернет-магазина с графиком выручки, входящей почтой, клиентской базой и настройками команды.", "inLanguage": "ru"}'
        }
      ]
    }
  },
  css: ['~/assets/css/main.css']
})
