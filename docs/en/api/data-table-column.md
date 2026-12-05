# `DataTableColumn`

`DataTableColumn` describes a column inside `DataTable` but does not render a
standalone DOM element. Its props and slots are used to build headers and cells
and to configure search and sorting.

[`DataTable`](data-table.md) · [Typing](../guides/typed-table.md) ·
[Styling](../guides/customization.md)

## Props

| Prop                 | Type                         | Default and purpose                                                        |
| -------------------- | ---------------------------- | -------------------------------------------------------------------------- |
| `title`              | `string`                     | Empty header                                                               |
| `field`              | `string`                     | `undefined`; direct record property name                                   |
| `value`              | `(item: unknown) => unknown` | `undefined`; computed value with priority over `field`                     |
| `searchable`         | `boolean`                    | `false`; includes the value in `local` search; ignored in `remote` mode    |
| `sortable`           | `boolean`                    | `false`; enables the sorting control                                       |
| `sortField`          | `string`                     | `undefined`; server field name for `remote` sorting; falls back to `field` |
| `width`              | `string`                     | `undefined`; `CSS Grid` column size                                        |
| `textAlign`          | `left`, `center`, `right`    | `left`; content alignment                                                  |
| `sticky`             | `left` or `right`            | `undefined`; sticks the column to one side                                 |
| `textOverflow`       | `wrap` or `ellipsis`         | `wrap`; cell text behavior                                                 |
| `headerTextOverflow` | `wrap` or `ellipsis`         | `wrap`; header text behavior                                               |

For `TypedDataTableColumn<T>`, `field` is restricted to string keys of `T`, and
`value` accepts a record of type `T`.

## Column identity

`key` is the standard Vue key rather than a component prop. A non-empty string
key becomes the column identifier. Without an explicit key, a column with
`field="name"` receives `field:name`. A column defined only by `value` or `cell`
must have an explicit key.

Keys must be unique. `_internal:` is reserved for numbering and selection columns.
`sort.by` contains the column identifier, while a server receives `sortField` or
`field`. A column must have at least one content source: `field`, `value`, or `cell`.

## Value and rendering

Search, sorting, and default rendering obtain a value in this order:

1. `value(item)`, when defined;
2. `item[field]` otherwise.

`field` reads only a direct property. `field="user.name"` does not traverse a
nested object; use `value` for that case.

The `cell` slot changes rendering only. A formatted value in the slot does not
change the value used by search or sorting. `null` and `undefined` render as an
empty string. Other default values render as text without interpreting HTML.

## Search in `local` mode

Only columns with `searchable=true` participate. Matching is case-insensitive and
checks whether the string value contains the trimmed search query. `null` and
`undefined` are treated as an empty string. Diacritics are not removed and HTML
entities are not decoded.

If no column is searchable, `searchQuery` does not filter `items`. The `filter`
prop is included only in `remote` requests and has no effect on `items`.

## Sorting in `local` mode

Supported values are strings, finite numbers, booleans, `null`, and `undefined`.
All non-empty values in the active column must have the same type.

| Type                   | Order                                     |
| ---------------------- | ----------------------------------------- |
| Number                 | Numeric comparison                        |
| Boolean                | `false` before `true` in ascending order  |
| String                 | JavaScript order without locale collation |
| `null` and `undefined` | Always after non-empty values             |
| Equal values           | Preserve source record order              |

Objects, mixed non-empty types, `NaN`, `Infinity`, and `-Infinity` produce an
error when sorting is active. The complete `items` array is validated before
pagination, including records hidden by search. Custom comparators are not part
of API `2.0`.

## Sorting and search in `remote` mode

The server determines record order. A sortable column requires a non-empty
`sortField` or `field`; a computed column without `field` must provide the server
name through `sortField`.

`searchable` applies only to `local` mode. In `remote` mode, the server receives
one `search` value and decides which fields participate.

## Slots

### `header`

The slot receives `{ title: string }` and replaces header content. The dedicated
sorting button and `aria-sort` remain. Clicking slot content does not sort the
column. Interactive custom content is responsible for its accessible name and
keyboard behavior.

### `cell`

| Field    | Meaning                                   |
| -------- | ----------------------------------------- |
| `item`   | Source record `T`                         |
| `key`    | Record key `RowKey`                       |
| `index`  | Visible row index starting at `0`         |
| `number` | One-based number across paginated records |

With pagination, `number` equals `(page - 1) * perPage + index + 1`; otherwise it
equals `index + 1`. Reordering changes `index` and `number`, not `key`.

## Width and sticky columns

Display order is: left-sticky → regular → right-sticky. A sticky column requires
a positive fixed `px` width. Percentages, `auto`, `fr`, and `calc()` are not
accepted because offsets are calculated by summing widths without DOM measurement.

Without `width`, the default is `minmax(0, 1fr)` when `scrollX` is disabled and
`max-content` when it is enabled. If all visible columns have fixed pixel widths
with `scrollX=true`, `DataTable` shrinks to their total width without exceeding
its parent; larger totals produce horizontal scrolling.

## Text overflow and alignment

Headers and cells wrap by default, including long words. `ellipsis` requires a
constrained width. Default cell text remains available through the native `title`
tooltip; custom `cell` content controls its own tooltip. `textAlign` also applies
to the slot wrapper.

The standard `class` binding applies to the header and every cell in the column.

## Example: computed value, sticky columns, and actions

```vue
<script setup lang="ts">
import { ref } from 'vue'
import {
  DataTable as BaseDataTable,
  DataTableColumn as BaseDataTableColumn,
  type TypedDataTable,
  type TypedDataTableColumn,
} from 'vue-datatables-182'
import 'vue-datatables-182/dist/index.css'

type Invoice = { id: number; name: string; amountCents: number }

const DataTable: TypedDataTable<Invoice> = BaseDataTable
const DataTableColumn: TypedDataTableColumn<Invoice> = BaseDataTableColumn
const openedId = ref<number | null>(null)
const items: Invoice[] = [{ id: 1, name: 'Service invoice', amountCents: 125000 }]
</script>

<template>
  <DataTable
    :items="items"
    row-key="id"
    scroll-x
    source="local"
  >
    <DataTableColumn
      field="name"
      sticky="left"
      title="Name"
      width="180px"
    />
    <DataTableColumn
      key="amount"
      sortable
      text-align="right"
      title="Amount"
      :value="(item) => item.amountCents / 100"
    >
      <template #cell="{ item }">{{ (item.amountCents / 100).toFixed(2) }}</template>
    </DataTableColumn>
    <DataTableColumn
      key="actions"
      sticky="right"
      title="Actions"
      width="140px"
    >
      <template #cell="{ item }">
        <button
          type="button"
          @click.stop="openedId = item.id"
        >
          Open
        </button>
      </template>
    </DataTableColumn>
  </DataTable>
  <output v-if="openedId !== null">Opened invoice: {{ openedId }}</output>
</template>
```

For `remote` sorting of the computed amount, add
`sort-field="amount_cents"`. The server receives `amount_cents`, while `sort.by`
remains `amount`.

## Reactive updates

Columns can be declared through `v-for`, `v-if`, and fragments. With stable keys,
changes to `title`, `width`, `sticky`, `class`, `value`, text settings, and slots do
not recreate `DataTable`. A new `value` function reruns `local` processing. Purely
visual changes do not create a `remote` request.
