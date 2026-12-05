# `DataTable` state

[Public API](/api/) · [`DataTable`](data-table.md)

`DataTable` state includes the search query, active sorting, current page, page
size, and selected row keys. Each field can use internal state or a controlled
prop supplied by the parent.

## Internal and controlled state

| Field        | Controlled prop    | Initial prop              |
| ------------ | ------------------ | ------------------------- |
| Page         | `page`             | `defaultPage`             |
| Page size    | `rowsPerPageCount` | `defaultRowsPerPageCount` |
| Search query | `searchQuery`      | `defaultSearchQuery`      |
| Sorting      | `sort`             | `defaultSort`             |
| Selection    | `selectedRowKeys`  | `defaultSelectedRowKeys`  |

Ownership is determined independently for each field when the instance is
created. A controlled prop other than `undefined` makes the parent its value
source. `sort=null` is controlled state without active sorting. Ownership does not
change during the instance lifecycle; switching requires remounting.

For internal state, a `default…` prop is read once. Later user actions update the
value inside `DataTable`; changing `defaultPage` on an existing instance does not
move it to another page.

For controlled state, a user action emits `update:…`. The new value is displayed
after the parent updates the prop. `v-model` connects the prop and event handler.

### Transition example

For example, clicking page `3` with controlled `page=2` emits `update:page` with
`3`. If the parent keeps `page=2`, the component remains on page `2`. Internal
state changes immediately.

`update:*` events are available for both ownership models and are emitted only
for actual value changes. Selected-key arrays are compared by content and order;
sorting is compared by `by` and `direction`, not object identity.

## Batched changes

Changes in one Vue update cycle are processed together. The originating action is
applied first, followed by dependent page and selection constraints. Search,
sorting, and pagination run once with the final values.

For a controlled field, `update:*` alone does not change the value or start a
`remote` request. The parent must provide the updated prop. Confirmed search or
sorting changes use page `1`; if controlled `page` still contains an old value,
the component emits `update:page` with `1`. A fully controlled parent must handle
dependent `update:page` and `update:selectedRowKeys` events as well.

## Normalization

| Prop                 | Rule                                                                                  |
| -------------------- | ------------------------------------------------------------------------------------- |
| `page`               | Positive finite integer; fractions are truncated and invalid values become `1`        |
| `rowsPerPageCount`   | Positive finite integer; invalid values become `25`                                   |
| `rowsPerPageOptions` | Invalid values and duplicates are removed; the current size is added to a copied list |
| `searchQuery`        | Stored unchanged; surrounding whitespace is removed during processing                 |
| `sort`               | `{ by, direction }` or `null`; an invalid key or direction clears sorting             |
| `selectionLimit`     | Non-negative integer or `null`; invalid values are configuration errors               |
| `rowKey`             | String or finite number; keys must be unique                                          |

The maximum page is derived from `filtered` and page size. Before the first
`remote` response, `filtered` is unknown, so the initial page is not constrained
by the initially empty record set.

When search is disabled, processing uses an empty query regardless of
`searchQuery`. `sort.by` must reference an existing column with `sortable=true`.
Removing that column clears sorting.

A row key can be an empty string, but not `null`, `undefined`, `NaN`, `Infinity`,
or `-Infinity`. Number `1` and string `'1'` are different keys. `local` mode checks
the complete `items` array; `remote` mode checks every server response.

When a controlled value is normalized, the component emits its `update:*` event
once with the valid value. Continuing to pass the invalid prop does not create an
event loop. Static configuration errors use `Error`; response errors enter the
error state and emit `requestError`.

## State transitions

| Change                                | Result                                                                                |
| ------------------------------------- | ------------------------------------------------------------------------------------- |
| `page`                                | Normalize page and clear selection                                                    |
| `rowsPerPageCount`                    | Move to page `1` and clear selection                                                  |
| `searchQuery`                         | Move to page `1` and clear selection, including when pagination is disabled           |
| `sort`                                | Move to page `1` and clear selection, including when pagination is disabled           |
| `items` or a server response          | Update counts, constrain page, and reconcile selected keys                            |
| `filter`                              | In `remote` mode: page `1`, cleared selection, and a request; ignored in `local` mode |
| `source` or `url`                     | Cancel previous work, clear records, error, and selection, then use page `1`          |
| `requestAdapter` or `responseAdapter` | In `remote` mode, cancel previous work and refresh records                            |
| `rowKey`                              | Clear selection and validate keys again                                               |
| `selection=false`                     | Clear selection                                                                       |
| Lower `selectionLimit`                | Keep the first allowed keys in selection order                                        |
| `pagination=false`                    | Process page `1`, clear selection, and refresh records                                |
| Column processing changes             | Update rendering, search, and sorting                                                 |
| Visual column changes or `density`    | Update the interface without a `remote` request                                       |

Passing an equivalent normalized value does not reset page or selection. For
example, a new `sort` object with the same fields is not a sorting change. Changes
inside `items` and `filter` are tracked deeply; the library does not mutate them.

If an external reactive dependency inside `value` affects `local` search or
sorting without changing `DataTable` props, `reload()` reruns `items` processing.

## Row selection

Selection is limited to visible records. `selectionLimit=0` disables selection,
`null` removes the limit, and the default is `1000`. The header checkbox selects
visible rows in display order up to the limit. During loading, error, or a zero
limit, selection controls are disabled.

Key reconciliation preserves order and removes duplicates and keys without a
visible row. Initial keys in `remote` mode wait for the first response. Missing
keys are then removed; controlled state emits `update:selectedRowKeys` with the
remaining keys.

## Event order

Events from one action are emitted in this order:

1. the directly changed field;
2. dependent page;
3. dependent selected keys.

`selectionChange` follows an actual change to keys used by the component. With
controlled state, that normally happens after the parent provides the updated
prop. Mandatory constraints, such as removing a key for a deleted row, apply
immediately. The event `items` field contains visible records in `keys` order.

## Typical cases

| Situation                                    | Result                                    |
| -------------------------------------------- | ----------------------------------------- |
| Internal page size changes from `25` to `50` | It remains `50` after another render      |
| Search on page `4` leaves one page           | Page becomes `1` and selection clears     |
| A selected record is removed from `items`    | Its key is removed from selection         |
| Parent does not update a controlled prop     | The provided prop value remains displayed |
| Only a selection checkbox changes            | No `remote` request starts                |
| `page` changes while `pagination=false`      | Processing still uses page `1`            |
