# API

Публичный контракт определяет поддерживаемое окружение, формат пакета,
экспортируемые значения и функциональные границы версии `2.0`. Параметры,
события и поведение компонентов описаны в отдельных справочниках.

## Документация

- [`DataTable`](data-table.md): параметры, слоты, события и методы экземпляра.
- [`DataTableColumn`](data-table-column.md): значения, ключи, размеры и закрепление.
- [Состояние](state.md): внутреннее и управляемое состояние, нормализация и переходы.
- [Режим `remote`](remote.md): запросы, ответы и адаптеры.
- [Типизация](../guides/typed-table.md): псевдонимы компонентов с типом записи `T`.
- [Оформление](../guides/customization.md): темы, `CSS`-переменные и внешние элементы управления.
- [Миграция](../guides/migration.md): переход с `1.x`.

## Совместимость

| Область             | Поддерживаемое окружение                                                                              |
| ------------------- | ----------------------------------------------------------------------------------------------------- |
| `Vue`               | `^3.5.0`                                                                                              |
| `TypeScript`        | `5.5` или новее                                                                                       |
| Браузеры            | `Firefox 84.0+`; две последние стабильные версии `Chrome`, `Edge` и `Safari`, включая `Safari` на iOS |
| Сборщики            | `Vite` и `Webpack 5` с поддержкой `ESM`, компонентов `Vue` и `CSS`                                    |
| Серверный рендеринг | Режим `local` с последующей гидратацией; запрос режима `remote` после монтирования в браузере         |

`Vue 2`, `Internet Explorer` и версии браузеров вне указанной матрицы
не поддерживаются.

## Формат пакета

Пакет публикуется в формате `ESM`. Сборки `CommonJS` и `UMD` отсутствуют.
Компоненты, функции и типы импортируются из корня пакета:

```ts
import { DataTable, DataTableColumn } from 'vue-datatables-182'
```

Стили подключаются отдельно:

```ts
import 'vue-datatables-182/dist/index.css'
```

## Экспортируемые значения

Из корня пакета экспортируются:

- `DataTable`, `DataTableColumn`, `VueDatatables182`;
- `Source`, `SortDirection`, `TextAlign`, `Sticky`;
- `defaultMessages`, `englishMessages`, `russianMessages`,
  `defaultRequestAdapter`, `defaultResponseAdapter`.

Строковые константы `Source`, `SortDirection`, `TextAlign` и `Sticky` также
доступны как типы.

## Экспортируемые типы

| Группа                    | Типы                                                                                                                        |
| ------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| Таблица                   | `DataTableProps<T>`, `DataTableSlots`, `DataTableEmits<T>`, `Sort`                                                          |
| Колонка                   | `DataTableColumnProps`, `DataTableColumnSlots<T>`, `CellSlotProps<T>`, `HeaderSlotProps`                                    |
| Элементы управления       | `ToolbarSlotProps`, `SearchSlotProps`, `PaginationSlotProps`, `RowsPerPageSlotProps`                                        |
| Типизированные компоненты | `TypedDataTable<T>`, `TypedDataTableColumn<T>`                                                                              |
| Записи                    | `RowItem`, `RowValue`, `RowKey`, `RowKeySelector<T>`                                                                        |
| Сообщения и плагин        | `TableLocale`, `TableMessages`, `TableMessagesResolver`, `PageDetailsContext`, `PluginOptions`                              |
| Режим `remote`            | `TableFilter`, `RequestContext`, `BuiltRequest`, `RequestAdapter`, `BuiltResponse<T>`, `ResponseAdapter<T>`, `TableData<T>` |
| События запросов          | `RequestStartPayload`, `RequestSuccessPayload<T>`, `RequestErrorPayload`, `RequestEndPayload`                               |
| События строк             | `RowClickPayload<T>`, `SelectionChangePayload<T>`                                                                           |

Внутренние модули состояния, обработки данных, отображения и реестра колонок
не входят в публичный контракт. Их прямой импорт не поддерживается.
