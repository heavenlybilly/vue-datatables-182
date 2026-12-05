# Record typing

For strict record typing, import the source components under helper names and
assign `TypedDataTable<T>` and `TypedDataTableColumn<T>` to local aliases. The
annotations preserve prop, slot, event, and method inference in Vue templates
without creating runtime wrappers.

## Example

```vue
<script setup lang="ts">
import { ref, useTemplateRef } from 'vue'
import {
  DataTable as BaseDataTable,
  DataTableColumn as BaseDataTableColumn,
  type SelectionChangePayload,
  type TypedDataTable,
  type TypedDataTableColumn,
} from 'vue-datatables-182'
import 'vue-datatables-182/dist/index.css'

type User = {
  id: number
  name: string
  balance: number
}

const DataTable: TypedDataTable<User> = BaseDataTable
const DataTableColumn: TypedDataTableColumn<User> = BaseDataTableColumn
const table = useTemplateRef<InstanceType<typeof DataTable>>('table')

const selectedNames = ref<string[]>([])
const users: User[] = [
  { id: 1, name: 'Alice', balance: 12500 },
  { id: 2, name: 'Bob', balance: 8400 },
]

function onSelection({ items }: SelectionChangePayload<User>) {
  selectedNames.value = items.map((item) => item.name)
}

function clear() {
  table.value?.clearSelection()
}
</script>

<template>
  <DataTable
    ref="table"
    :items="users"
    row-key="id"
    selection
    source="local"
    @selection-change="onSelection"
  >
    <DataTableColumn
      field="name"
      searchable
      sortable
      title="Name"
    />
    <DataTableColumn
      field="balance"
      sortable
      text-align="right"
      title="Balance"
    >
      <template #cell="{ item }">{{ item.balance.toFixed(2) }}</template>
    </DataTableColumn>
  </DataTable>
  <p>Selected users: {{ selectedNames.join(', ') }}</p>
  <button
    type="button"
    @click="clear"
  >
    Clear selection
  </button>
</template>
```

The editor knows that `item` in `cell` is `User`, so `item.balance` is a number
and a missing property is a type error.

## Where `T` applies

| API area          | Typing                        |
| ----------------- | ----------------------------- |
| `items`           | Array of `T` records          |
| String `rowKey`   | String key of `T`             |
| Function `rowKey` | Accepts `T`, returns `RowKey` |
| `responseAdapter` | Returns records of `T`        |
| Column `field`    | String key of `T`             |
| Column `value`    | Accepts `T`                   |
| `cell.item`       | Record `T`                    |
| `rowClick`        | `item` is `T`                 |
| `selectionChange` | `items` is `T[]`              |
| `requestSuccess`  | Response records are `T`      |

`sortField` remains an arbitrary string because the server name may differ from a
record property. A column key is also independent of `T`; `key="actions"` is valid.

## Instance reference and exports

`useTemplateRef<InstanceType<typeof DataTable>>('table')` connects the instance
type to `ref="table"` and preserves `reload()` and `clearSelection()`.

The package exports `TypedDataTable<T>`, `TypedDataTableColumn<T>`,
`DataTableProps<T>`, `DataTableEmits<T>`, and `DataTableColumnSlots<T>` for aliases,
application wrappers, and event handlers.

## Limitations

- A regular `DataTable` import does not infer a template record type from `items`.
- Vue does not verify that a table alias and nested column aliases use the same `T`.
- Static types do not validate a server response; `responseAdapter` must inspect
  the actual `unknown` JSON value.
- Stable keys, uniqueness, and allowed runtime values are validated independently
  of TypeScript.
