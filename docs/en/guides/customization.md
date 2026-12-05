# Styling

Include `vue-datatables-182/dist/index.css`. `class` and `style` on `DataTable`
apply to the `.dt182` root. Styling can be set there or inherited from a parent.

Defaults are fallback arguments of `var()`: inherited CSS variables take priority,
and the fallback applies only when no value is available. Sass compilation is not
required in the consuming application.

## Background and theme inheritance

`--dt182-background` controls the root and regular cell background. Without an
inherited value, the root is transparent and regular cells fall back to white.
Sticky cells use `--dt182-sticky-background`, then `--dt182-background`, then white.

Striped, hovered, selected, and selected-hover rows have separate variables so
sticky cells remain readable while scrolling.

## Theme example

```vue
<script setup lang="ts">
import { DataTable, DataTableColumn } from 'vue-datatables-182'
import 'vue-datatables-182/dist/index.css'

const items = [{ id: 1, name: 'Project Alpha' }]
</script>

<template>
  <DataTable
    class="orders-table"
    density="compact"
    :items="items"
    row-key="id"
    source="local"
  >
    <DataTableColumn
      field="name"
      sortable
      text-overflow="ellipsis"
      title="Project"
    />
  </DataTable>
</template>

<style>
.orders-table {
  --dt182-checkbox-color: #48642d;
  --dt182-focus-color: #48642d;
  --dt182-row-selected-background: #edf4e5;
  --dt182-row-selected-hover-background: #e1edd3;
  --dt182-border-radius: 0.25rem;
}
</style>
```

A variable on a parent container affects nested tables. A value on one `DataTable`
instance is limited to that subtree. Components rendered in custom slots can use
the same variables.

## CSS variables

| Variable                                | Default                                          | Purpose                                          |
| --------------------------------------- | ------------------------------------------------ | ------------------------------------------------ |
| `--dt182-background`                    | `transparent` for root; `#fff` for regular cells | Root and cell background                         |
| `--dt182-text-color`                    | `#243041`                                        | Main text                                        |
| `--dt182-muted-color`                   | `#596579`                                        | Search hint, range, and states                   |
| `--dt182-border-color`                  | `#dce2e9`                                        | Table and control borders                        |
| `--dt182-font-family`                   | `inherit`                                        | Font family                                      |
| `--dt182-font-size`                     | `0.875rem`                                       | Base text size                                   |
| `--dt182-border-radius`                 | `0.375rem`                                       | Table and control radius                         |
| `--dt182-panel-gap`                     | `0.75rem`                                        | Panel gaps                                       |
| `--dt182-cell-padding-block`            | `0.625rem` comfortable; `0.375rem` compact       | Vertical cell padding                            |
| `--dt182-cell-padding-inline`           | `0.75rem`                                        | Horizontal cell padding                          |
| `--dt182-control-height`                | `2.25rem` comfortable; `2rem` compact            | Minimum control height                           |
| `--dt182-header-background`             | `#f3f5f8`                                        | Header background                                |
| `--dt182-header-hover-background`       | `#e7ecf3`                                        | Sorting-button hover                             |
| `--dt182-sort-button-width`             | `2rem`                                           | Sorting-button width                             |
| `--dt182-sort-color`                    | `currentColor`                                   | Sorting icon color                               |
| `--dt182-sticky-background`             | `var(--dt182-background, #fff)`                  | Sticky cell background                           |
| `--dt182-sticky-divider-color`          | `var(--dt182-border-color, #dce2e9)`             | Sticky-group divider                             |
| `--dt182-row-striped-background`        | `#f8fafc`                                        | Striped row                                      |
| `--dt182-row-hover-background`          | `#edf3fc`                                        | Row hover and focus-within                       |
| `--dt182-row-selected-background`       | `#e2ecfc`                                        | Selected row                                     |
| `--dt182-row-selected-hover-background` | `#d5e4fa`                                        | Selected row hover                               |
| `--dt182-control-background`            | `#fff`                                           | Search, page size, pagination, and state actions |
| `--dt182-control-hover-background`      | `#edf3fc`                                        | Pagination hover                                 |
| `--dt182-page-active-background`        | `#e2ecfc`                                        | Current page                                     |
| `--dt182-disabled-color`                | `#8390a3`                                        | Disabled control text                            |
| `--dt182-search-width`                  | `15rem`                                          | Search width constrained by its container        |
| `--dt182-focus-color`                   | `#2457c5`                                        | Keyboard focus color                             |
| `--dt182-checkbox-size`                 | `0.875rem`                                       | Checkbox mark size                               |
| `--dt182-checkbox-color`                | `#2457c5`                                        | Checked and indeterminate background             |
| `--dt182-checkbox-border-color`         | `#8390a3`                                        | Unchecked border                                 |
| `--dt182-checkbox-mark-color`           | `#fff`                                           | Check and indeterminate mark                     |
| `--dt182-checkbox-stroke-width`         | `1px`                                            | Mark stroke width                                |
| `--dt182-skeleton-background`           | `#edf0f4`                                        | Loading bar background                           |
| `--dt182-skeleton-highlight`            | `#f8f9fb`                                        | Loading bar highlight                            |
| `--dt182-error-background`              | `#fffbfb`                                        | Error background                                 |
| `--dt182-error-color`                   | `#af3a3a`                                        | Error text                                       |
| `--dt182-transition-duration`           | `150ms`                                          | Transition duration                              |

Explicit cell padding and control height override `density`. Control height is a
minimum and can grow with text. `--dt182-density-*` and
`--dt182-viewport-width` are internal and not part of the public API.

## Dark theme

A dark theme should set backgrounds, text, borders, controls, selected and hovered
rows, disabled controls, loading bars, and errors. `DataTable` does not track the
system theme; the application changes a class or variables through
`prefers-color-scheme` or a stored preference.

```css
.dark-table {
  --dt182-background: #17212e;
  --dt182-text-color: #e8edf5;
  --dt182-muted-color: #b3bfd0;
  --dt182-border-color: #435166;
  --dt182-header-background: #243247;
  --dt182-header-hover-background: #354662;
  --dt182-control-background: #17212e;
  --dt182-control-hover-background: #354662;
  --dt182-page-active-background: #354662;
  --dt182-row-striped-background: #1c293b;
  --dt182-row-hover-background: #293a52;
  --dt182-row-selected-background: #314967;
  --dt182-row-selected-hover-background: #3b5677;
  --dt182-checkbox-color: #91b5ff;
  --dt182-checkbox-mark-color: #17212e;
  --dt182-checkbox-border-color: #a7b5ca;
  --dt182-focus-color: #91b5ff;
  --dt182-disabled-color: #8c99ab;
  --dt182-skeleton-background: #243247;
  --dt182-skeleton-highlight: #354662;
  --dt182-error-background: #39212a;
  --dt182-error-color: #ffb6c2;

  color-scheme: dark;
}
```

## Control behavior

### Sorting and header

Sorting uses a dedicated full-height button. Header text and the `header` slot do
not sort on click.

### Selection checkbox

Selection remains a native checkbox with a `24 × 24px` hit area at a `16px` root
font size. Its visual mark can be resized without reducing the hit area.

### Search, panels, and rows

Search has a fixed width. Panels and pagination wrap when space is limited.
`scrollX` enables horizontal scrolling. Selected-row colors take priority over
striping and regular hover.

### Long text and sticky columns

`ellipsis` requires a constrained column width. Default full text is available
through native `title`; custom `cell` content controls its own tooltip. The
application can reduce sticky columns in narrow containers; the component does
not remove `sticky` automatically.

## External controls

The `search`, `rowsPerPage`, and `pagination` slots can render design-system
controls. `DataTable` supplies state and update functions, so normalization and
dependent transitions remain inside the component. The application is responsible
for styling, accessible names, focus indicators, and disabled states.

```vue
<script setup lang="ts">
import { DataTable, DataTableColumn } from 'vue-datatables-182'
import 'vue-datatables-182/dist/index.css'

const items = [
  { id: 1, name: 'Alice' },
  { id: 2, name: 'Bob' },
]
</script>

<template>
  <DataTable
    :default-rows-per-page-count="1"
    :items="items"
    row-key="id"
    source="local"
  >
    <DataTableColumn
      field="name"
      searchable
      title="Name"
    />
    <template #search="{ value, setValue }">
      <input
        aria-label="Search users"
        :value="value"
        @input="setValue(($event.target as HTMLInputElement).value)"
      />
    </template>
    <template #pagination="{ page, pageCount, setPage }">
      <button
        :disabled="page <= 1"
        type="button"
        @click="setPage(page - 1)"
      >
        Previous
      </button>
      <span>Page {{ page }} of {{ pageCount }}</span>
      <button
        :disabled="page >= pageCount"
        type="button"
        @click="setPage(page + 1)"
      >
        Next
      </button>
    </template>
  </DataTable>
</template>
```

## Stable CSS classes

Stable classes include `.dt182`, `.dt182-top`, `.dt182-bottom`,
`.dt182-table-viewport`, `.dt182-table`, `.dt182-column`, `.dt182-cell`,
`.dt182-cell-content`, `.dt182-row--selected`, `.dt182-row--striped`,
`.dt182-sort-column-btn`, `.dt182-checkbox-element`, `.dt182-checkbox-icon`,
`.dt182-search`, `.dt182-paginator`, and `.dt182-data-state`.

`DataTableColumn` `class` applies to its header and cells. Prefer variables and
explicit classes over DOM-position selectors. In scoped styles, variables can be
set on `DataTable`; use `:deep()` to reach an internal class.

## Accessibility and compatibility

Library styles do not style buttons and fields rendered by custom slots. Built-in
controls preserve native keyboard behavior. Firefox 84 uses `:focus` and
`:focus-within` fallbacks. Loading animation and transitions are disabled when
`prefers-reduced-motion` is active.
