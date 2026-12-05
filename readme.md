# vue-datatables-182

[![npm version](https://img.shields.io/npm/v/vue-datatables-182)](https://www.npmjs.com/package/vue-datatables-182)
[![CI](https://github.com/heavenlybilly/vue-datatables-182/actions/workflows/ci.yml/badge.svg?branch=dev)](https://github.com/heavenlybilly/vue-datatables-182/actions/workflows/ci.yml)
[![license](https://img.shields.io/npm/l/vue-datatables-182)](LICENSE)
[![Vue 3](https://img.shields.io/badge/Vue-3.5%2B-42b883?logo=vuedotjs&logoColor=white)](https://vuejs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178c6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)

Accessible and type-safe data table components for `Vue 3`. The package supports
both browser-side data processing and server-backed tables while keeping the
rendering and state APIs consistent.

[Documentation](https://heavenlybilly.github.io/vue-datatables-182/) ·
[Getting started](https://heavenlybilly.github.io/vue-datatables-182/guides/getting-started) ·
[API](https://heavenlybilly.github.io/vue-datatables-182/api/) ·
[Migration from 1.x](https://heavenlybilly.github.io/vue-datatables-182/guides/migration)

## Features

- `local` and `remote` data sources;
- search, sorting, pagination, and configurable page sizes;
- row selection with controlled and internal state;
- sticky columns and headers;
- typed props, slots, events, and record-aware component aliases;
- loading, empty, no-results, and error states;
- application-wide localization and request adapters;
- theme customization through public `CSS` variables;
- accessible table semantics and keyboard-operable controls;
- server-side rendering for `local` tables and client-side loading for `remote` tables.

## Requirements

- `Vue ^3.5.0`;
- an `ESM`-capable bundler with Vue component support, such as `Vite` or `Webpack 5`;
- `TypeScript 5.5` or later when static typing is used.

The complete browser support matrix is available in the
[API documentation](https://heavenlybilly.github.io/vue-datatables-182/api/).

## Installation

```sh
npm install vue-datatables-182
```

The components are imported from the package root. The stylesheet is included
separately:

```ts
import { DataTable, DataTableColumn } from 'vue-datatables-182'
import 'vue-datatables-182/dist/index.css'
```

## Basic usage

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

`rowKey` is required and identifies each record with a unique string or finite
number. In `local` mode, search, sorting, and pagination are applied to the
`items` array without mutating it.

For record-specific slot and event types, the original components can be
specialized with `TypedDataTable<T>` and `TypedDataTableColumn<T>`. The
[typing guide](https://heavenlybilly.github.io/vue-datatables-182/guides/typed-table)
describes the complete contract.

## Data sources

### `local`

Records are provided through `items`. Search, sorting, and pagination run in the
browser. Search and sorting use the value produced by a column's `value` or
`field`, independently of its rendered `cell` slot.

### `remote`

Records are loaded from `url`. The default adapters send the current page, page
size, search query, sorting, and filter to the server and expect an object with
`items`, `total`, and optional `filtered` fields.

Custom `requestAdapter` and `responseAdapter` functions can map another server
contract to the component API. Request formats, cancellation, loading states,
and error handling are covered by the
[`remote` mode guide](https://heavenlybilly.github.io/vue-datatables-182/api/remote).

## Documentation

| Guide                                                                                         | Contents                                                               |
| --------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| [Getting started](https://heavenlybilly.github.io/vue-datatables-182/guides/getting-started)  | Installation, first table, and the choice between `local` and `remote` |
| [`DataTable`](https://heavenlybilly.github.io/vue-datatables-182/api/data-table)              | Props, slots, events, methods, and messages                            |
| [`DataTableColumn`](https://heavenlybilly.github.io/vue-datatables-182/api/data-table-column) | Values, keys, rendering, sizing, and sticky columns                    |
| [State](https://heavenlybilly.github.io/vue-datatables-182/api/state)                         | Internal and controlled state, normalization, and transitions          |
| [`remote` mode](https://heavenlybilly.github.io/vue-datatables-182/api/remote)                | Requests, responses, adapters, cancellation, and errors                |
| [Record typing](https://heavenlybilly.github.io/vue-datatables-182/guides/typed-table)        | Typed component aliases and type-system limitations                    |
| [Styling](https://heavenlybilly.github.io/vue-datatables-182/guides/customization)            | `CSS` variables, density, themes, and external controls                |
| [Migration](https://heavenlybilly.github.io/vue-datatables-182/guides/migration)              | Migration from `1.x` to `2.0`                                          |

## License

[MIT](LICENSE)
