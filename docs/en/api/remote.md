# `remote` mode and HTTP requests

[Public API](/api/) · [`DataTable`](data-table.md)

With `source="remote"`, the component requests a server-prepared record set. The
server handles search, filtering, sorting, and pagination; `DataTable` does not
apply them again to the returned `items` array.

## Request context

`requestAdapter` receives `RequestContext` with `url`, `pagination`, and
`requestBody`.

| Field           | Rule                                                       |
| --------------- | ---------------------------------------------------------- |
| `page`          | Current page; omitted when pagination is disabled          |
| `perPage`       | Page size; omitted when pagination is disabled             |
| `search`        | Trimmed search query; omitted when empty or `search=false` |
| `sortBy`        | Column `sortField` or `field`; omitted without sorting     |
| `sortDirection` | `asc` or `desc`; omitted without sorting                   |
| `filter`        | JSON-compatible object; defaults to `{}`                   |

`sort.by` contains the column identifier, while the server receives `sortField`
or `field`.

## Adapters

`RequestAdapter` synchronously converts `RequestContext` to `BuiltRequest`.
`ResponseAdapter<T>` synchronously converts an `unknown` JSON value to
`BuiltResponse<T>`. Async adapters are not part of the contract.

Defaults work without installing the plugin. Custom adapters can be supplied as
component props or application configuration; component props take precedence.
The response adapter validates its custom schema, after which `DataTable` checks
the result structure, counters, record count, and row keys.

## HTTP request

| `BuiltRequest` field | Type                                | Default                    |
| -------------------- | ----------------------------------- | -------------------------- |
| `url`                | `string`                            | Required non-empty address |
| `method`             | `GET` or `POST`                     | `POST`                     |
| `headers`            | `Record<string, string>`            | `{}`                       |
| `requestBody`        | JSON-compatible value               | `undefined`                |
| `credentials`        | `omit`, `same-origin`, or `include` | `same-origin`              |

The default adapter sends `requestBody` as `JSON` in a `POST` request. It adds
`Content-Type: application/json` only when a body exists and the adapter did not
provide that header.

For `GET`, a custom adapter serializes parameters with `URL` or
`URLSearchParams` and returns an address without `requestBody`; a GET body is an
error. `FormData`, streams, binary bodies, mutation methods, and custom network
transports are not supported. Data mutation belongs outside `DataTable`.

### CSRF and cross-origin requests

Application `csrfToken` is added as `X-CSRF-TOKEN` only to browser `POST` requests
on the same origin. An adapter header takes precedence. Cross-origin requests do
not receive the token automatically; their `credentials` and headers come from
`requestAdapter`.

## Response structure

The received JSON is passed to `responseAdapter`, which returns
`BuiltResponse<T>`:

```json
{
  "items": [{ "id": 1, "name": "Alice" }],
  "total": 100,
  "filtered": 40
}
```

| Field      | Meaning                                                   |
| ---------- | --------------------------------------------------------- |
| `items`    | Current page records                                      |
| `total`    | Record count before filtering                             |
| `filtered` | Count after filtering; falls back to `total` when omitted |

Normalized `TableData<T>` always contains all three fields. Counters must be
non-negative safe integers and `filtered` cannot exceed `total`.

With pagination, `items.length` cannot exceed `filtered` or `perPage`. Without
pagination, the server returns the complete filtered result and `items.length`
must equal `filtered`. Every record must have a valid unique `rowKey`. Invalid
JSON, adapter output, counters, or keys enter the error state and emit
`requestError`.

### Page correction

After deletion or filtering, the current page can exceed the new page count. The
server may return an empty `items` array with the current `filtered` count.
`DataTable` then computes the last valid page and performs one corrective request.

The first attempt emits `requestSuccess` and a successful `requestEnd`, followed
by `update:page` and a new request ID. If the second response still cannot produce
a valid page, the component enters the error state and does not create a third
request. Only the final current result replaces displayed records.

## Request triggers

| Change                              | Timing                                               |
| ----------------------------------- | ---------------------------------------------------- |
| Initial browser mount               | Immediately after mounting                           |
| Page, page size, sorting, or source | Immediately after state applies                      |
| Search query or `filter`            | After `300 ms` delay                                 |
| `reload()`                          | Immediately, even for an equivalent previous request |
| Selection, density, or styling      | No request                                           |

Changes in one Vue update cycle are combined into one request. An immediate change
cancels a pending search delay. Equivalent context and adapter references do not
repeat an in-progress or already successful request. Retrying after an error is
allowed; a new adapter function reference counts as configuration change.

## Loading and retained rows

The initial request displays `loading`. During later requests, existing rows stay
in place while animated bars hide cell content, preserving geometry. A custom
`loading` slot replaces the complete row area. Selection and row clicks are
disabled while loading.

Changing `source` or `url` clears previous records. Errors hide old rows and show
`error`. Silent background refresh and built-in polling are not provided;
`reload()` uses the same loading UI as automatic requests.

## Cancellation and events

Each attempt has an increasing `requestId`. A new request aborts the previous one.
Only the current attempt can update records, error, and loading state.

| Result                                                 | Events                                                                         |
| ------------------------------------------------------ | ------------------------------------------------------------------------------ |
| Successful request                                     | `requestStart` → `requestSuccess` → `requestEnd` with `success`                |
| Network, HTTP, JSON, or response adapter error         | `requestError` → `requestEnd` with `error`; an existing `requestStart` remains |
| Context or request adapter error before `BuiltRequest` | `requestError` → `requestEnd` with `error`, without `requestStart`             |
| Aborted active attempt                                 | Only `requestEnd` with `aborted`                                               |
| Cancelled delay before an attempt                      | No events                                                                      |

Unmounting aborts current work and prevents later events. `reload()` resolves after
success, error, or cancellation and does not reject for transport errors.

## Server rendering

`remote` requests and search delay start only after browser mounting. SSR outputs
the initial empty state without HTTP events. Server-side loading and passing a
prefetched remote result are not part of API `2.0`. In `local` mode, provided
records and columns can be rendered on the server.
