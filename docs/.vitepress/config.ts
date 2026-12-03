import { defineConfig } from 'vitepress'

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
  rewrites: {
    'api/README.md': 'api/index.md',
  },
  srcExclude: ['development/**'],

  locales: {
    root: {
      label: 'Русский',
      lang: 'ru-RU',
      title: 'Vue Datatables 182',
      description: 'Доступный компонент таблицы данных для Vue 3',
    },
    en: {
      label: 'English',
      lang: 'en-US',
      link: '/en/',
      title: 'Vue Datatables 182',
      description: 'Accessible data table component for Vue 3',
    },
  },

  themeConfig: {
    logo: '/logo.svg',
    search: {
      provider: 'local',
      options: {
        locales: {
          root: {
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
    locales: {
      root: {
        nav: [
          {
            text: 'Руководства',
            link: '/guides/typed-table',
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
                {
                  text: 'Обзор',
                  link: '/api/',
                },
                {
                  text: 'DataTable',
                  link: '/api/data-table',
                },
                {
                  text: 'DataTableColumn',
                  link: '/api/data-table-column',
                },
                {
                  text: 'Состояние',
                  link: '/api/state',
                },
                {
                  text: 'Удалённый режим',
                  link: '/api/remote',
                },
              ],
            },
          ],
          '/guides/': [
            {
              text: 'Руководства',
              items: [
                {
                  text: 'Типизация строк',
                  link: '/guides/typed-table',
                },
                {
                  text: 'Оформление',
                  link: '/guides/customization',
                },
                {
                  text: 'Миграция с 1.x',
                  link: '/guides/migration',
                },
              ],
            },
          ],
        },
        editLink: {
          pattern: 'https://github.com/heavenlybilly/vue-datatables-182/edit/main/docs/:path',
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
      },
      en: {
        nav: [
          {
            text: 'Home',
            link: '/en/',
          },
        ],
        sidebar: [],
      },
    },
  },
})
