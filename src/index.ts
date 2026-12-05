import VueDatatables182 from './components/plugin'
import { DataTable, DataTableColumn } from './public-components'

export { DataTable, DataTableColumn, VueDatatables182 }

export type {
  DefineComponent,
  TypedDataTable,
  TypedDataTableColumn,
} from './component-declarations'

export { defaultRequestAdapter, defaultResponseAdapter } from './components/data/default-adapters'

export * from './types'

export { defaultMessages } from './components/localization/default-messages'
export { englishMessages } from './components/localization/english-messages'
export { russianMessages } from './components/localization/russian-messages'
