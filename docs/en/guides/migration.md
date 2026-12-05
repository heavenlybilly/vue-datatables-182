# Migrating from `1.x` to `2.0`

Version `2.0` targets `Vue ^3.5.0`, uses the Composition API, and is published as
`ESM`. `CommonJS` and `UMD` builds are not provided. Vue 2 applications continue
to use `1.x`.

This guide is only for existing `1.x` applications. New integrations start with
[Getting started](getting-started.md).

Migration changes component registration, state ownership, row selection,
columns, server communication, events, and public types. Updating the dependency
alone is insufficient because removed names and data shapes have no compatibility
aliases.

## Localization contract change

The current API uses English by default and selects a built-in locale with the
`locale` prop set to `en` or `ru`. The previous `messages` object is replaced by
a function that receives the effective locale:

```vue2
<DataTable :messages="{ empty: 'No records.' }" />
```

```vue
<script setup lang="ts">
import { DataTable } from 'vue-datatables-182'
</script>

<template>
  <DataTable
    locale="ru"
    row-key="id"
    :messages="
      (locale) => ({
        empty: locale === 'ru' ? 'Нет записей.' : 'No records.',
      })
    "
  />
</template>
```

Plugin configuration uses the same shape. If the built-in translation is enough,
`messages` is not required:

```ts
import { createApp } from 'vue'
import { VueDatatables182 } from 'vue-datatables-182'

const app = createApp({})

app.use(VueDatatables182, { locale: 'ru' })
```

An unknown locale falls back to English. For reactive language switching, the
application passes its current value to the `locale` prop; plugin configuration
only provides the default.

Message keys used only for accessibility now have the `AriaLabel` suffix. For
example, `tableLabel` becomes `tableAriaLabel`, `search` becomes
`searchAriaLabel`, `page` becomes `pageAriaLabel`, and `sort` becomes
`sortAriaLabel`. The same rule applies to pagination, selection, and numbering.
The focusable row-activation button text becomes `activateRowLabel` because it is
button content rather than an `aria-label`. See the
[`DataTable` reference](../api/data-table.md) for the complete list.

## Migration map

### Environment and registration

| `1.x`                          | `2.0`                                       |
| ------------------------------ | ------------------------------------------- |
| `Vue 2`, `Vue.use`             | `Vue ^3.5.0`, `createApp(...).use(...)`     |
| `.es.js` and `.umd.js` files   | Imports from the package root               |
| `DataTable`, `DataTableColumn` | Same component names                        |
| `csrfToken`                    | Application-scoped plugin option            |
| `registerGlobally`             | Removed; components are imported explicitly |
| `dist/index.css`               | Same stylesheet path                        |

### Props and state

| `1.x`                               | `2.0`                                            |
| ----------------------------------- | ------------------------------------------------ |
| `filters`                           | `filter`                                         |
| `searching`                         | `search`                                         |
| `showRangeInfo`                     | `showPageDetails`                                |
| `rowSelection`                      | `selection`                                      |
| `disallowSelectAll`                 | Inverted `allowSelectAll`                        |
| `rowsPerPageCount` as initial value | `defaultRowsPerPageCount`                        |
| `orderBy`, `orderDirection`         | `sort` or `defaultSort` with `{ by, direction }` |
| Selected record objects             | `selectedRowKeys` or `defaultSelectedRowKeys`    |

`source`, `items`, `url`, `pagination`, `rowsPerPageOptions`, `numbering`,
`rowsClickable`, and `selectOnRowClick` remain. `remote` mode requires a non-empty
`url`.

### Columns and slots

| `1.x`                                  | `2.0`                                                      |
| -------------------------------------- | ---------------------------------------------------------- |
| `orderable`                            | `sortable`                                                 |
| `fixedColumnsStart`, `fixedColumnsEnd` | Per-column `sticky="left"` or `sticky="right"`             |
| `actions` prop and slot                | Regular `DataTableColumn` with `cell`                      |
| `cell` with `{ item, index, number }`  | Adds `key`                                                 |
| Automatic HTML entity decoding         | Plain text or explicit transformation in `value` or `cell` |

`field`, `title`, `width`, `textAlign`, and `searchable` remain. Toolbar slots
remain and now receive context props.

### Events and methods

| `1.x`                          | `2.0`                                                          |
| ------------------------------ | -------------------------------------------------------------- |
| `update:selected-rows`         | `update:selectedRowKeys` and `selectionChange`                 |
| `row-click`                    | `rowClick` with `{ key, item }`                                |
| `loading-start`, `loading-end` | `requestStart`, `requestSuccess`, `requestError`, `requestEnd` |
| `reload`                       | `reload(): Promise<void>`                                      |
| `deselectAllRows`              | `clearSelection()`                                             |

### Requests and types

| `1.x`                     | `2.0`                                             |
| ------------------------- | ------------------------------------------------- |
| `method`, `defaultMethod` | `requestAdapter`; default method is `POST`        |
| Arbitrary response shape  | `responseAdapter` → `{ items, total, filtered? }` |
| `DT`-prefixed types       | Named exports from the package root               |

## Component registration

Vue 2 registration:

```ts2
import Vue from 'vue'
import { VueDatatables182 } from 'vue-datatables-182'
Vue.use(VueDatatables182, { registerGlobally: true, defaultMethod: 'GET' })
```

In Vue 3, components are imported where they are used. The plugin configures only
shared application values:

```ts
import { createApp } from 'vue'
import { VueDatatables182 } from 'vue-datatables-182'
import 'vue-datatables-182/dist/index.css'
import App from './App.vue'

createApp(App).use(VueDatatables182, { csrfToken: 'token' }).mount('#app')
```

The plugin does not globally register `DataTable` or `DataTableColumn`, and it is
not required for the components to work. Adapter, message, and CSRF configuration
is isolated to one application instance, including SSR applications.

## State and selection

Version `2.0` separates initial props from controlled props. Selection stores
stable record keys, so every table requires `rowKey`.

An equivalent selection migration starts with the old template:

```vue2
<data-table
  :items="users"
  :rows-per-page-count="10"
  order-by="name"
  order-direction="asc"
  row-selection
  searching
  source="local"
  @update:selected-rows="selectedRows = $event"
>
  <data-table-column field="name" orderable title="Name" />
</data-table>
```

In `2.0`, page and sorting use initial props, selection uses keys, and component
methods are accessed through a typed template ref:

```vue
<script setup lang="ts">
import { ref, useTemplateRef } from 'vue'
import { DataTable, DataTableColumn, type RowKey } from 'vue-datatables-182'

const users = [
  { id: 1, name: 'Alice' },
  { id: 2, name: 'Bob' },
]
const selectedKeys = ref<RowKey[]>([])
const table = useTemplateRef<InstanceType<typeof DataTable>>('table')
</script>

<template>
  <button
    type="button"
    @click="table?.clearSelection()"
  >
    Clear selection
  </button>
  <DataTable
    ref="table"
    v-model:selected-row-keys="selectedKeys"
    :default-rows-per-page-count="10"
    :default-sort="{ by: 'name', direction: 'asc' }"
    :items="users"
    row-key="id"
    selection
    source="local"
  >
    <DataTableColumn
      key="name"
      field="name"
      searchable
      sortable
      title="Name"
    />
  </DataTable>
</template>
```

### Initial and controlled values

| State         | Initial prop              | Controlled prop    |
| ------------- | ------------------------- | ------------------ |
| Page          | `defaultPage`             | `page`             |
| Page size     | `defaultRowsPerPageCount` | `rowsPerPageCount` |
| Search query  | `defaultSearchQuery`      | `searchQuery`      |
| Sorting       | `defaultSort`             | `sort`             |
| Selected keys | `defaultSelectedRowKeys`  | `selectedRowKeys`  |

Initial props are read once and then use internal state. A controlled prop makes
the parent the value source; user actions emit the corresponding `update:*` event.
Ownership is determined per field and does not change during the instance
lifecycle. `sort=null` is controlled state without active sorting.

### Keys and selected records

`rowKey` resolves each record to a unique string or a number other than `NaN` and
infinity. Array indexes are unstable after sorting and filtering. Selection is
limited to the current page and clears after page, page-size, search, or sorting
changes. Cross-page selection is not part of API `2.0`.

### Instance methods

`clearSelection()` replaces `deselectAllRows`. With controlled state it emits an
empty `update:selectedRowKeys`; the state changes after the parent updates the prop.
Use `useTemplateRef<InstanceType<typeof DataTable>>('table')` for an instance ref.

## Columns

### Actions column

An actions column is a regular `DataTableColumn` with `key="actions"` and `cell`.
Buttons use `@click.stop` when they must not trigger the row handler or selection.

### Sticky columns

Sticky columns use per-column `sticky`. They require a positive fixed width in
`px`; `%`, `auto`, `fr`, and `calc()` are not accepted.

### Column keys and values

A column defined only through `value` or `cell` needs an explicit non-empty key.
`sort.by` contains that key. The server receives `sortField`, falling back to
`field`. `value` controls rendering, search, and sorting; `cell` changes rendering
only.

### `cell` slot context

The slot receives `item`, `key`, `index`, and `number`. `index` starts at zero on
the current page; `number` includes the pagination offset. Reordering changes
`index` and `number`, not the stable row `key`.

### Text and `local` sorting

HTML entities are no longer decoded. `local` sorting supports homogeneous strings,
finite numbers, booleans, `null`, and `undefined`; objects and mixed types are not
supported.

## Server requests

### Default request

The default request is `POST` with a JSON body containing `filter` and enabled
page, search, and sorting fields. Disabled pagination omits `page` and `perPage`.

### GET request

For a GET endpoint, a custom `requestAdapter` serializes `requestBody` into the URL:

```ts
import type { RequestAdapter } from 'vue-datatables-182'

export const getRequest: RequestAdapter = ({ url, requestBody }) => {
  const target = new URL(url, window.location.href)
  Object.entries(requestBody).forEach(([key, value]) => {
    if (value !== undefined) {
      target.searchParams.set(
        key,
        typeof value === 'object' ? JSON.stringify(value) : String(value),
      )
    }
  })
  return { url: target.href, method: 'GET', credentials: 'same-origin' }
}
```

The adapter accesses `window` only after browser mounting. Cross-origin
credentials and headers are explicit. Automatic `csrfToken` applies only to
same-origin POST requests. `FormData` and arbitrary HTTP methods are not supported.

### Server response

The default response contains `items`, `total`, and optional `filtered`. When
`filtered` is absent, `total` is used. Both counters must be non-negative safe
integers and `filtered <= total`. A custom `ResponseAdapter<Item>` receives
`unknown` and must validate the actual server JSON.

## Events

| Previous event                          | New event and payload                                                        |
| --------------------------------------- | ---------------------------------------------------------------------------- |
| `update:selected-rows` with row objects | `update:selectedRowKeys` with keys; `selectionChange` with `{ keys, items }` |
| `row-click` with the previous wrapper   | `rowClick` with `{ key, item }`                                              |
| `loading-start`                         | `requestStart` with `{ requestId, request }`                                 |
| `loading-end`                           | `requestEnd` with `{ requestId, status }`                                    |

Template handlers use kebab case: `@request-success`, `@request-error`,
`@request-end`, `@row-click`, and `@selection-change`. TypeScript event contracts
use camelCase names.

`requestId` increases within one `DataTable` instance. An adapter failure before a
request is built does not emit `requestStart`. Cancellation emits `requestEnd` with
`aborted`. No events are emitted after unmounting. `local` mode emits no HTTP
request events.

## Typing and imports

### Public types

Old `DT`-prefixed types are replaced by named package-root exports, including
`PluginOptions`, `RowKey`, `Sort`, `RequestAdapter`, `ResponseAdapter`, and event
payload types. There is no separate `DataTableMethods` export.

### Record type

Import source components under helper names and assign
`TypedDataTable<Item>` and `TypedDataTableColumn<Item>` to aliases. These types
specialize props, slots, and events without runtime wrappers. Regular imports keep
the general `RowItem` type.

### Import paths

Imports from `dist/vue-datatables-182.es.js` and
`dist/vue-datatables-182.umd.js` are replaced by package-root imports. Styles are
imported from `vue-datatables-182/dist/index.css`.

## Styling and slots

### Styling

Build-time Sass configuration is replaced by public CSS variables set on the
`DataTable` root or inherited from a parent.

### Slots

`search`, `rowsPerPage`, and
`pagination` slots replace their controls. `header` changes header content only;
sorting remains on a dedicated button.

## Migration sequence

1. Move the application to `Vue ^3.5.0` and `ESM`.
2. Replace import paths and component registration.
3. Rename props, events, and methods using the map above.
4. Add stable `rowKey` values and migrate selection from objects to keys.
5. Separate initial and controlled state.
6. Move a custom server contract into request and response adapters.
7. Replace Sass configuration with public CSS variables and update slots.

After migration, the application uses public package-root imports only and no
longer depends on `1.x` API names removed in `2.0`.
