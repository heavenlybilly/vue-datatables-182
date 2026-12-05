import type { TableMessages } from '../../types/messages'

const records = (count: number) => (count % 10 === 1 && count % 100 !== 11 ? 'записи' : 'записей')

export const russianMessages: Readonly<TableMessages> = Object.freeze({
  tableAriaLabel: 'Таблица',
  searchAriaLabel: 'Поиск',
  searchPlaceholder: 'Введите для поиска',
  clearSearch: 'Очистить поиск',
  rowsPerPage: 'Записей на странице',
  paginationAriaLabel: 'Навигация по страницам',
  firstPageAriaLabel: 'Первая страница',
  previousPageAriaLabel: 'Предыдущая страница',
  nextPageAriaLabel: 'Следующая страница',
  lastPageAriaLabel: 'Последняя страница',
  pageAriaLabel: (page: number) => `Страница ${page}`,
  sortAriaLabel: (title: string) => `Сортировать: ${title}`,
  selectAllAriaLabel: 'Выбрать все видимые строки',
  selectRowAriaLabel: (number: number) => `Выбрать строку ${number}`,
  activateRowLabel: (number: number) => `Открыть строку ${number}`,
  numberingAriaLabel: 'Номер строки',
  selectionAriaLabel: 'Выбор строк',
  loading: 'Загрузка…',
  empty: 'Нет данных.',
  noResults: 'Ничего не найдено.',
  error: 'Не удалось загрузить данные.',
  retry: 'Повторить',
  pageDetails: ({ start, end, filtered, total }) => {
    const range = `Записи с ${start} до ${end} из ${filtered} ${records(filtered)}`

    return total === filtered ? range : `${range} (из ${total} ${records(total)})`
  },
})
