# Getting started

`vue-datatables-182` provides table components for `Vue 3`. It supports `local`
and `remote` modes, search, sorting, pagination, row selection, sticky columns and
headers, theme customization, and strict `TypeScript` typing.

This guide covers installation and a minimal table in `local` mode, where records
are processed in the browser without server requests.

## Requirements

- `Vue ^3.5.0`;
- an `ESM`-capable bundler with Vue component support, such as `Vite` or `Webpack 5`;
- `TypeScript 5.5` or later when static typing is used;
- `Firefox 84.0` or later, or a current `Chrome`, `Edge`, or `Safari` release.

See the [compatibility matrix](/api/#compatibility) for the complete environment contract.

## Installation

```sh
npm install vue-datatables-182
```

Import components from the package root and include the stylesheet explicitly:

```ts
import { DataTable, DataTableColumn } from 'vue-datatables-182'
import 'vue-datatables-182/dist/index.css'
```

## First table

The example passes records as an array. The name column supports search and sorting;
the department column participates in search.

```vue
<script setup lang="ts">
import { DataTable, DataTableColumn } from 'vue-datatables-182'
import 'vue-datatables-182/dist/index.css'

const users = [
  { id: 1, name: 'Alice', department: 'Sales' },
  { id: 2, name: 'Bob', department: 'Support' },
  { id: 3, name: 'Carol', department: 'Sales' },
]
</script>

<template>
  <DataTable
    :items="users"
    row-key="id"
    source="local"
  >
    <DataTableColumn
      field="name"
      searchable
      sortable
      title="Name"
    />
    <DataTableColumn
      field="department"
      searchable
      title="Department"
    />
  </DataTable>
</template>
```

After mounting, `DataTable` renders rows, search, page-size selection, and
pagination. Controls appear only when they apply to the current configuration.

## How the example works

### Record source

With `source="local"`, records come from `items`. Search, sorting, and pagination
run in the browser. The component does not mutate the source array or its records.

With `source="remote"`, the component requests `url` and builds rows from the
server response; `items` is not used. See the [`remote` mode guide](/api/remote).

### Row key

`row-key="id"` names the property containing a unique record key. A key must be a
unique string or a number other than `NaN`, `Infinity`, and `-Infinity`. Stable keys
are required for selection, row events, and updates after sorting. A function that
returns a key can be used instead of a property name.

### Columns

Each `DataTableColumn` describes one column:

- `field` names a record property;
- `title` defines the header;
- `searchable` includes the column value in `local` search;
- `sortable` enables the dedicated sorting button.

Use `value` for computed values. The `cell` slot replaces only the rendered cell;
search and sorting continue to use `value` or `field`.

## Next steps

- [Record typing](/guides/typed-table)
- [`remote` mode](/api/remote)
- [State](/api/state)
- [Styling](/guides/customization)
- [`DataTable` API](/api/data-table)
- [Migration from `1.x`](/guides/migration)
