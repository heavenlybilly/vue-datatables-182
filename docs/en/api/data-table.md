<script setup lang="ts">
import lifecycleUrl from '../../assets/lifecycle.svg?url'
</script>

# `DataTable`

`DataTable` coordinates the record source, state, and rendered interface. Columns
are declared inside it with `DataTableColumn`.

[Public API](/api/) · [Columns](data-table-column.md) · [State](state.md) ·
[`remote` mode](remote.md) · [Typing](../guides/typed-table.md) ·
[Styling](../guides/customization.md)

## Lifecycle

<div class="lifecycle-diagram">
  <a
    aria-label="Open the DataTable lifecycle diagram at full size"
    :href="lifecycleUrl"
    rel="noopener"
    target="_blank"
  >
    <img
      alt="DataTable initialization, data processing, updates, and cleanup"
      src="../../assets/lifecycle.svg"
    >
  </a>
</div>

## Interface structure

![Table panels, columns, cells, and states](../../assets/ui-highlight.svg)

The component creates numbering and selection columns. Record actions use a
regular column with a `cell` slot; there is no dedicated actions slot. State slots
replace the row area without replacing the header or control panels.

## Props

| Prop                      | Type                       | Default and behavior                                                              |
| ------------------------- | -------------------------- | --------------------------------------------------------------------------------- |
| `locale`                  | `string`                   | Application configuration or `'en'`; built-in locales are `en` and `ru`           |
| `messages`                | `TableMessagesResolver`    | Function providing targeted overrides for the effective locale                    |
| `source`                  | `local` or `remote`        | `'remote'`; selects browser processing or server requests                         |
| `items`                   | `readonly RowItem[]`       | `[]`; source records for `local` mode                                             |
| `url`                     | `string`                   | `undefined`; a non-empty URL is required in `remote` mode                         |
| `filter`                  | `TableFilter`              | `{}`; included in `remote` requests and ignored in `local` mode                   |
| `requestAdapter`          | `RequestAdapter`           | Prop, application configuration, or `defaultRequestAdapter`                       |
| `responseAdapter`         | `ResponseAdapter<T>`       | Prop, application configuration, or `defaultResponseAdapter`                      |
| `pagination`              | `boolean`                  | `true`; enables paging, page-size selection, and navigation                       |
| `page`                    | `number`                   | `undefined`; controlled current page                                              |
| `defaultPage`             | `number`                   | `1`; initial page for internal state                                              |
| `rowsPerPageCount`        | `number`                   | `undefined`; controlled page size                                                 |
| `defaultRowsPerPageCount` | `number`                   | `25`; initial page size for internal state                                        |
| `rowsPerPageOptions`      | `readonly number[]`        | `[10, 25, 50, 100]`; page-size options                                            |
| `search`                  | `boolean`                  | `true`; enables the search control and `searchQuery` processing                   |
| `searchQuery`             | `string`                   | `undefined`; controlled search query                                              |
| `defaultSearchQuery`      | `string`                   | `''`; initial query for internal state                                            |
| `sort`                    | `Sort`                     | `undefined`; controlled sorting; `null` means no sorting                          |
| `defaultSort`             | `Sort`                     | `null`; initial sorting for internal state                                        |
| `rowKey`                  | `RowKeySelector<RowItem>`  | Required property name or function returning a unique key                         |
| `selection`               | `boolean`                  | `false`; adds the selection checkbox column                                       |
| `selectedRowKeys`         | `readonly RowKey[]`        | `undefined`; controlled selected keys                                             |
| `defaultSelectedRowKeys`  | `readonly RowKey[]`        | `[]`; initial selected keys for internal state                                    |
| `allowSelectAll`          | `boolean`                  | `true`; enables the header checkbox for visible rows                              |
| `selectionLimit`          | `number` or `null`         | `1000`; `0` disables selection and `null` removes the limit                       |
| `rowsClickable`           | `boolean`                  | `false`; enables row interaction and `rowClick`                                   |
| `selectOnRowClick`        | `boolean`                  | `false`; changes selection on row click; requires `rowsClickable` and `selection` |
| `showPageDetails`         | `boolean`                  | `true`; shows the visible range and record counts                                 |
| `scrollX`                 | `boolean`                  | `false`; enables horizontal scrolling and content-based column sizing             |
| `stickyHeader`            | `boolean`                  | `false`; sticks the header inside the scroll viewport                             |
| `verticalBorders`         | `boolean`                  | `false`; displays vertical column borders                                         |
| `striped`                 | `boolean`                  | `false`; alternates row backgrounds                                               |
| `density`                 | `compact` or `comfortable` | `comfortable`; controls vertical spacing and control height                       |
| `numbering`               | `boolean`                  | `false`; adds a row-number column                                                 |

In `local` mode, search, sorting, and pagination process `items` in the browser.
In `remote` mode, the component requests `url` and renders server response records.

When `pagination=false`, page-size and navigation controls are hidden. `local`
mode displays the complete search result; `remote` requests omit `page` and `perPage`.

## Slots

| Slot                   | Props                          | Purpose                                 |
| ---------------------- | ------------------------------ | --------------------------------------- |
| `default`              | None                           | Column declarations                     |
| `topLeftBeforeActions` | `ToolbarSlotProps`             | Content before search                   |
| `topLeftAfterActions`  | `ToolbarSlotProps`             | Content after search                    |
| `topRight`             | `ToolbarSlotProps`             | Right side of the top toolbar           |
| `search`               | `{ value, setValue }`          | Search control                          |
| `rowsPerPage`          | `{ value, options, setValue }` | Page-size control                       |
| `pagination`           | `{ page, pageCount, setPage }` | Page navigation                         |
| `empty`                | None                           | The source contains no records          |
| `noResults`            | None                           | Search or filtering produced no records |
| `loading`              | None                           | Custom loading state                    |
| `error`                | `{ error, retry }`             | Error state and request retry           |

### Top toolbar

`ToolbarSlotProps` contains `selectedCount`, `loading`, `clearSelection`, and
`reload`.

### Controls

A custom control slot replaces its built-in control while state normalization
stays inside `DataTable`.

`empty` is used when the source has no records. `noResults` is used when records
exist but none match search or server filtering. In `remote` mode the distinction
comes from `total` and `filtered`. Both slots replace only the row area.

## Events

| Event                     | Payload                                                            |
| ------------------------- | ------------------------------------------------------------------ |
| `update:page`             | `number`                                                           |
| `update:rowsPerPageCount` | `number`                                                           |
| `update:searchQuery`      | `string`                                                           |
| `update:sort`             | `Sort`                                                             |
| `update:selectedRowKeys`  | `RowKey[]`                                                         |
| `selectionChange`         | `{ keys: RowKey[], items: T[] }`                                   |
| `rowClick`                | `{ key: RowKey, item: T }`                                         |
| `requestStart`            | `{ requestId: number, request: BuiltRequest }`                     |
| `requestSuccess`          | `{ requestId: number, data: TableData<T> }`                        |
| `requestError`            | `{ requestId: number, error: unknown }`                            |
| `requestEnd`              | `{ requestId: number, status: 'success' \| 'error' \| 'aborted' }` |

TypeScript event names use `camelCase`; templates use kebab case, such as
`@row-click`, `@selection-change`, and `@request-success`.

`rowClick` is emitted only with `rowsClickable=true`. An interactive element in a
`cell` slot uses `@click.stop` when its click must not trigger the row handler.

## Instance methods

| Method                    | Behavior                                                                        |
| ------------------------- | ------------------------------------------------------------------------------- |
| `reload(): Promise<void>` | Reprocesses `items` in `local` mode or forces a request in `remote` mode        |
| `clearSelection(): void`  | Clears internal selection or emits `update:selectedRowKeys` with an empty array |

The instance reference has type `InstanceType<typeof DataTable>`. In `remote`
mode, `reload()` bypasses request-equivalence checks. Its promise resolves after
success, error, or cancellation; errors are exposed through state and
`requestError`, not promise rejection.

## State ownership

| State         | Initial prop              | Controlled prop    |
| ------------- | ------------------------- | ------------------ |
| Page          | `defaultPage`             | `page`             |
| Page size     | `defaultRowsPerPageCount` | `rowsPerPageCount` |
| Search query  | `defaultSearchQuery`      | `searchQuery`      |
| Sorting       | `defaultSort`             | `sort`             |
| Selected keys | `defaultSelectedRowKeys`  | `selectedRowKeys`  |

An initial prop is read once when the instance is created. A controlled prop makes
the parent the value source; user actions emit the corresponding `update:*` event.
See the [state guide](state.md) for normalization and dependent transitions.

## Messages and localization

The `locale` prop selects the language. Its priority is: `DataTable` prop →
application configuration → `'en'`. The package includes complete English (`en`)
and Russian (`ru`) dictionaries. An unknown locale uses English as its base, so an
application can provide any additional language through `messages`.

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
        empty: locale === 'ru' ? 'Записей пока нет.' : 'No records yet.',
      })
    "
  />
</template>
```

`messages` is a `TableMessagesResolver` function. It receives the effective locale
and returns `Partial<TableMessages>`. Message priority is: component resolver →
application resolver → selected built-in dictionary → English dictionary.
`undefined` values do not override the next level.

Application defaults are configured when installing the plugin:

```ts
import { createApp } from 'vue'
import { VueDatatables182 } from 'vue-datatables-182'

const app = createApp({})

app.use(VueDatatables182, {
  locale: 'ru',
  messages: (locale) => ({
    empty: locale === 'ru' ? 'Записей пока нет.' : 'No records yet.',
  }),
})
```

Plugin configuration is not a reactive language switch. To change the language at
runtime, pass a reactive value to the table prop:

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { DataTable } from 'vue-datatables-182'

const currentLocale = ref('en')
</script>

<template>
  <DataTable
    :locale="currentLocale"
    row-key="id"
  />
</template>
```

Accessibility-only messages explicitly end in `AriaLabel`:
`tableAriaLabel`, `searchAriaLabel`, `paginationAriaLabel`,
`firstPageAriaLabel`, `previousPageAriaLabel`, `nextPageAriaLabel`,
`lastPageAriaLabel`, `pageAriaLabel`, `sortAriaLabel`, `selectAllAriaLabel`,
`selectRowAriaLabel`, `numberingAriaLabel`, and `selectionAriaLabel`. They provide
accessible names and do not render visual headings. `pageAriaLabel`,
`sortAriaLabel`, and `selectRowAriaLabel` are functions.

`activateRowLabel` sets the text of the helper button that activates a clickable
row. The button is normally hidden, remains keyboard-accessible, and becomes
visible when focused, so this key does not represent an `aria-label`.

Visible messages are `searchPlaceholder`, `clearSearch`, `rowsPerPage`, `loading`,
`empty`, `noResults`, `error`, `retry`, and the `pageDetails` function.
`clearSearch` is also the button's accessible name because the same text appears
as a visible action in the default no-results state.

The package exports `englishMessages`, `russianMessages`, and `defaultMessages`;
`defaultMessages` is the English dictionary. State slots take precedence over
their default messages.
