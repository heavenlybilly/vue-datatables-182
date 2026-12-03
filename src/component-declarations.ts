import type {
  DataTableColumnProps,
  DataTableColumnSlots,
  DataTableEmits,
  DataTableProps,
  DataTableSlots,
  RequestEndPayload,
  RequestErrorPayload,
  RequestStartPayload,
  RequestSuccessPayload,
  RowClickPayload,
  RowItem,
  RowKey,
  SelectionChangePayload,
  Sort,
} from './types'

export type DefineComponent<Props, Slots, Emits, Methods = object> = {
  new (): {
    $props: Props
    $slots: Slots
    $emit: Emits
  } & Methods
} & Methods

export type DataTableListeners<T> = {
  'onUpdate:sort'?: (sort: Sort) => void
  'onUpdate:page'?: (page: number) => void
  'onUpdate:rowsPerPageCount'?: (perPage: number) => void
  'onUpdate:searchQuery'?: (query: string) => void
  'onUpdate:selectedRowKeys'?: (keys: RowKey[]) => void
  onSelectionChange?: (payload: SelectionChangePayload<T>) => void
  onRequestStart?: (payload: RequestStartPayload) => void
  onRequestEnd?: (payload: RequestEndPayload) => void
  onRequestError?: (payload: RequestErrorPayload) => void
  onRequestSuccess?: (payload: RequestSuccessPayload<T>) => void
  onRowClick?: (payload: RowClickPayload<T>) => void
}

export type DataTableMethods = {
  reload: () => Promise<void>
  clearSelection: () => void
}

export type DataTableColumnEmits = (event: never, ...args: never[]) => void

export type TypedDataTable<T extends object = RowItem> = DefineComponent<
  DataTableProps<T> & DataTableListeners<T>,
  DataTableSlots,
  DataTableEmits<T>,
  DataTableMethods
>

export type TypedDataTableColumn<T extends object = RowItem> = DefineComponent<
  Omit<DataTableColumnProps, 'field' | 'value'> & {
    field?: Extract<keyof T, string>
    value?: (item: T) => unknown
  },
  DataTableColumnSlots<T>,
  DataTableColumnEmits
>

export type TypedTable<T extends object> = {
  DataTable: DefineComponent<
    DataTableProps<T> & DataTableListeners<T>,
    DataTableSlots,
    DataTableEmits<T>,
    DataTableMethods
  >
  DataTableColumn: DefineComponent<
    Omit<DataTableColumnProps, 'field' | 'value'> & {
      field?: Extract<keyof T, string>
      value?: (item: T) => unknown
    },
    DataTableColumnSlots<T>,
    DataTableColumnEmits
  >
}
