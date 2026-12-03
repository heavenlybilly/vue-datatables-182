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
  RowItem,
} from './types'

export const DataTable = DataTableComponent as unknown as DefineComponent<
  DataTableProps & DataTableListeners<RowItem>,
  DataTableSlots,
  DataTableEmits,
  DataTableMethods
>

export const DataTableColumn = DataTableColumnComponent as unknown as DefineComponent<
  DataTableColumnProps,
  DataTableColumnSlots,
  DataTableColumnEmits
>
