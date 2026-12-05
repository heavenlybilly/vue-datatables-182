import type { TableMessages } from '../../types/messages'

export const englishMessages: Readonly<TableMessages> = Object.freeze({
  tableAriaLabel: 'Data table',
  searchAriaLabel: 'Search',
  searchPlaceholder: 'Search records',
  clearSearch: 'Clear search',
  rowsPerPage: 'Rows per page',
  paginationAriaLabel: 'Pagination',
  firstPageAriaLabel: 'First page',
  previousPageAriaLabel: 'Previous page',
  nextPageAriaLabel: 'Next page',
  lastPageAriaLabel: 'Last page',
  pageAriaLabel: (page: number) => `Page ${page}`,
  sortAriaLabel: (title: string) => `Sort by ${title}`,
  selectAllAriaLabel: 'Select all visible rows',
  selectRowAriaLabel: (number: number) => `Select row ${number}`,
  activateRowLabel: (number: number) => `Open row ${number}`,
  numberingAriaLabel: 'Row number',
  selectionAriaLabel: 'Row selection',
  loading: 'Loading…',
  empty: 'No records.',
  noResults: 'No matching records.',
  error: 'Could not load records.',
  retry: 'Retry',
  pageDetails: ({ start, end, filtered, total }) =>
    `${start}–${end} of ${filtered}${total === filtered ? '' : ` (${total} total)`}`,
})
