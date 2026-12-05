export type PageDetailsContext = {
  start: number
  end: number
  filtered: number
  total: number
}

export type TableLocale = string

export type TableMessages = {
  tableAriaLabel: string
  searchAriaLabel: string
  searchPlaceholder: string
  clearSearch: string
  rowsPerPage: string
  paginationAriaLabel: string
  firstPageAriaLabel: string
  previousPageAriaLabel: string
  nextPageAriaLabel: string
  lastPageAriaLabel: string
  pageAriaLabel: (page: number) => string
  sortAriaLabel: (title: string) => string
  selectAllAriaLabel: string
  selectRowAriaLabel: (number: number) => string
  activateRowLabel: (number: number) => string
  numberingAriaLabel: string
  selectionAriaLabel: string
  loading: string
  empty: string
  noResults: string
  error: string
  retry: string
  pageDetails: (context: PageDetailsContext) => string
}

export type TableMessagesResolver = (locale: TableLocale) => Partial<TableMessages>
