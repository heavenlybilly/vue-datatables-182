# API

The public contract defines the supported environment, package format, exported
values, and functional boundaries of version `2.0`. Component props, events, and
behavior are covered by dedicated references.

## Documentation

- [`DataTable`](data-table.md): props, slots, events, and instance methods.
- [`DataTableColumn`](data-table-column.md): values, keys, sizing, and sticky columns.
- [State](state.md): internal and controlled state, normalization, and transitions.
- [`remote` mode](remote.md): requests, responses, and adapters.
- [Record typing](../guides/typed-table.md): component aliases specialized for record type `T`.
- [Styling](../guides/customization.md): themes, `CSS` variables, and external controls.
- [Migration](../guides/migration.md): migration from `1.x`.

## Compatibility

| Area             | Supported environment                                                                               |
| ---------------- | --------------------------------------------------------------------------------------------------- |
| `Vue`            | `^3.5.0`                                                                                            |
| `TypeScript`     | `5.5` or later                                                                                      |
| Browsers         | `Firefox 84.0+`; two latest stable versions of `Chrome`, `Edge`, and `Safari`, including iOS Safari |
| Bundlers         | `Vite` and `Webpack 5` with `ESM`, Vue component, and `CSS` support                                 |
| Server rendering | `local` mode with hydration; `remote` request after mounting in the browser                         |

`Vue 2`, Internet Explorer, and browser versions outside this matrix are not supported.

## Package format

The package is published as `ESM`; `CommonJS` and `UMD` builds are not provided.

```ts
import { DataTable, DataTableColumn } from 'vue-datatables-182'
```

```ts
import 'vue-datatables-182/dist/index.css'
```

## Exported values

- `DataTable`, `DataTableColumn`, `VueDatatables182`;
- `Source`, `SortDirection`, `TextAlign`, `Sticky`;
- `defaultMessages`, `englishMessages`, `russianMessages`, `defaultRequestAdapter`,
  `defaultResponseAdapter`.

`Source`, `SortDirection`, `TextAlign`, and `Sticky` are available as both string
constants and types.

## Exported types

| Group               | Types                                                                                                                       |
| ------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| Table               | `DataTableProps<T>`, `DataTableSlots`, `DataTableEmits<T>`, `Sort`                                                          |
| Column              | `DataTableColumnProps`, `DataTableColumnSlots<T>`, `CellSlotProps<T>`, `HeaderSlotProps`                                    |
| Controls            | `ToolbarSlotProps`, `SearchSlotProps`, `PaginationSlotProps`, `RowsPerPageSlotProps`                                        |
| Typed components    | `TypedDataTable<T>`, `TypedDataTableColumn<T>`                                                                              |
| Records             | `RowItem`, `RowValue`, `RowKey`, `RowKeySelector<T>`                                                                        |
| Messages and plugin | `TableLocale`, `TableMessages`, `TableMessagesResolver`, `PageDetailsContext`, `PluginOptions`                              |
| `remote` mode       | `TableFilter`, `RequestContext`, `BuiltRequest`, `RequestAdapter`, `BuiltResponse<T>`, `ResponseAdapter<T>`, `TableData<T>` |
| Request events      | `RequestStartPayload`, `RequestSuccessPayload<T>`, `RequestErrorPayload`, `RequestEndPayload`                               |
| Row events          | `RowClickPayload<T>`, `SelectionChangePayload<T>`                                                                           |

Internal state, data processing, rendering, and column registry modules are not
part of the public contract and must not be imported directly.
