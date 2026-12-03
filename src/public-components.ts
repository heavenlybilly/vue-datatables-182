import type {
  DataTableColumnEmits,
  DataTableListeners,
  DataTableMethods,
  DefineComponent,
} from './component-declarations'
import DataTableComponent from './components/DataTable.vue'
import DataTableColumnComponent from './components/DataTableColumn.vue'
import type {
  DataTableColumnProps,
  DataTableColumnSlots,
  DataTableEmits,
  DataTableProps,
  DataTableSlots,
} from './types'

export const DataTable = DataTableComponent as unknown as DefineComponent<
  DataTableProps<any> & DataTableListeners<any>,
  DataTableSlots,
  DataTableEmits<any>,
  DataTableMethods
>

export const DataTableColumn = DataTableColumnComponent as unknown as DefineComponent<
  Omit<DataTableColumnProps, 'field' | 'value'> & {
    field?: any
    value?: (item: any) => unknown
  },
  DataTableColumnSlots<any>,
  DataTableColumnEmits
>
