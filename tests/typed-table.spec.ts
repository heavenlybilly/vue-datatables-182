import { describe, expect, it } from 'vitest'
import { DataTable, DataTableColumn } from '../src'
import DataTableComponent from '../src/components/DataTable.vue'
import DataTableColumnComponent from '../src/components/DataTableColumn.vue'

describe('public components', () => {
  it('exports the source components without runtime wrappers', () => {
    expect(DataTable).toBe(DataTableComponent)
    expect(DataTableColumn).toBe(DataTableColumnComponent)
  })
})
