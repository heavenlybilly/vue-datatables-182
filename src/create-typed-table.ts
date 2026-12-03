import type { TypedTable } from './component-declarations'
import { DataTable, DataTableColumn } from './public-components'

export type { TypedDataTable, TypedDataTableColumn, TypedTable } from './component-declarations'

export function createTypedTable<T extends object>(): TypedTable<T> {
  return {
    DataTable,
    DataTableColumn,
  } as unknown as TypedTable<T>
}
