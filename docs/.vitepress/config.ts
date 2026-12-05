import { type DefaultTheme, defineConfig } from 'vitepress'

const russianTheme: DefaultTheme.Config = {
  nav: [
    {
      text: 'Руководства',
      link: '/ru/guides/getting-started',
    },
    {
      text: 'API',
      link: '/ru/api/',
    },
  ],
  sidebar: {
    '/ru/api/': [
      {
        text: 'API',
        items: [
          {
            text: 'Обзор',
            link: '/ru/api/',
          },
          {
            text: 'DataTable',
            link: '/ru/api/data-table',
          },
          {
            text: 'DataTableColumn',
            link: '/ru/api/data-table-column',
          },
          {
            text: 'Состояние',
            link: '/ru/api/state',
          },
          {
            text: 'Удалённый режим',
            link: '/ru/api/remote',
          },
        ],
      },
    ],
    '/ru/guides/': [
      {
        text: 'Руководства',
        items: [
          {
            text: 'Начало работы',
            link: '/ru/guides/getting-started',
          },
          {
            text: 'Типизация записей',
            link: '/ru/guides/typed-table',
          },
          {
            text: 'Оформление',
            link: '/ru/guides/customization',
          },
          {
            text: 'Миграция с 1.x',
            link: '/ru/guides/migration',
          },
        ],
      },
    ],
  },
  editLink: {
    pattern: 'https://github.com/heavenlybilly/vue-datatables-182/edit/dev/docs/:path',
    text: 'Редактировать эту страницу',
  },
  lastUpdated: {
    text: 'Обновлено',
  },
  outline: {
    label: 'На этой странице',
  },
  docFooter: {
    prev: 'Предыдущая страница',
    next: 'Следующая страница',
  },
  darkModeSwitchLabel: 'Оформление',
  lightModeSwitchTitle: 'Включить светлую тему',
  darkModeSwitchTitle: 'Включить тёмную тему',
  sidebarMenuLabel: 'Меню',
  returnToTopLabel: 'Вернуться наверх',
  langMenuLabel: 'Выбрать язык',
  externalLinkIcon: true,
}

const englishTheme: DefaultTheme.Config = {
  nav: [
    {
      text: 'Guides',
      link: '/guides/getting-started',
    },
    {
      text: 'API',
      link: '/api/',
    },
  ],
  sidebar: {
    '/api/': [
      {
        text: 'API',
        items: [
          { text: 'Overview', link: '/api/' },
          { text: 'DataTable', link: '/api/data-table' },
          { text: 'DataTableColumn', link: '/api/data-table-column' },
          { text: 'State', link: '/api/state' },
          { text: 'remote mode', link: '/api/remote' },
        ],
      },
    ],
    '/guides/': [
      {
        text: 'Guides',
        items: [
          { text: 'Getting started', link: '/guides/getting-started' },
          { text: 'Record typing', link: '/guides/typed-table' },
          { text: 'Styling', link: '/guides/customization' },
          { text: 'Migration from 1.x', link: '/guides/migration' },
        ],
      },
    ],
  },
  editLink: {
    pattern: 'https://github.com/heavenlybilly/vue-datatables-182/edit/dev/docs/:path',
    text: 'Edit this page',
  },
  lastUpdated: { text: 'Updated' },
  outline: { label: 'On this page' },
  docFooter: { prev: 'Previous page', next: 'Next page' },
  darkModeSwitchLabel: 'Appearance',
  lightModeSwitchTitle: 'Switch to light theme',
  darkModeSwitchTitle: 'Switch to dark theme',
  sidebarMenuLabel: 'Menu',
  returnToTopLabel: 'Return to top',
  langMenuLabel: 'Change language',
  externalLinkIcon: true,
}

export default defineConfig({
  base: '/vue-datatables-182/',
  cleanUrls: true,
  lastUpdated: true,
  markdown: {
    languageAlias: {
      ts2: 'typescript',
      vue2: 'vue',
    },
  },
  rewrites(id) {
    if (id === 'en/api/README.md') {
      return 'api/index.md'
    }

    if (id === 'ru/api/README.md') {
      return 'ru/api/index.md'
    }

    if (id.startsWith('en/')) {
      return id.slice(3)
    }

    return id
  },
  srcExclude: ['development/**'],

  locales: {
    root: {
      label: 'English',
      lang: 'en-US',
      title: 'Vue Datatables 182',
      description: 'Accessible table components for Vue 3',
      themeConfig: englishTheme,
    },
    ru: {
      label: 'Русский',
      lang: 'ru-RU',
      link: '/ru/',
      title: 'Vue Datatables 182',
      description: 'Доступные компоненты таблицы для Vue 3',
      themeConfig: russianTheme,
    },
  },

  themeConfig: {
    logo: '/logo.svg',
    search: {
      provider: 'local',
      options: {
        locales: {
          ru: {
            translations: {
              button: {
                buttonText: 'Поиск',
                buttonAriaLabel: 'Поиск',
              },
              modal: {
                noResultsText: 'Ничего не найдено',
                resetButtonTitle: 'Сбросить поиск',
                footer: {
                  selectText: 'выбрать',
                  navigateText: 'перейти',
                  closeText: 'закрыть',
                },
              },
            },
          },
        },
      },
    },
    socialLinks: [
      {
        icon: 'github',
        link: 'https://github.com/heavenlybilly/vue-datatables-182',
      },
    ],
  },
})
