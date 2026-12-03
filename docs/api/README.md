# API

Публичный контракт определяет поддерживаемое окружение, формат пакета,
экспортируемые значения и функциональные границы версии `2.0`. Поведение
отдельных компонентов раскрывается в профильных справочниках.

## Документация

- [Таблица `DataTable`](data-table.md): параметры, слоты, события и методы.
- [Колонка `DataTableColumn`](data-table-column.md): значения, ключи и закрепление.
- [Состояние](state.md): владение значениями, нормализация и переходы.
- [Удалённый режим](remote.md): запросы, ответы и адаптеры.
- [Типизация](../guides/typed-table.md): фабрика `createTypedTable<T>()`.
- [Оформление](../guides/customization.md): `CSS`-переменные и визуальная настройка.
- [Миграция](../guides/migration.md): переход с `1.x`.

## Совместимость

| Область             | Поддерживаемое окружение                                                                              |
| ------------------- | ----------------------------------------------------------------------------------------------------- |
| `Vue`               | `^3.5.0`                                                                                              |
| `TypeScript`        | `5.5` или новее                                                                                       |
| Браузеры            | `Firefox 84.0+`; две последние стабильные версии `Chrome`, `Edge` и `Safari`, включая `Safari` на iOS |
| Сборщики            | `Vite` и `Webpack 5` с поддержкой `ESM`, компонентов `Vue` и `CSS`                                    |
| Серверный рендеринг | Локальный режим с последующей гидратацией; запрос удалённого режима после монтирования в браузере     |

`Vue 2`, `Internet Explorer` и версии браузеров вне указанной матрицы
не поддерживаются.

## Формат пакета

Пакет публикуется в формате `ESM`. Сборки `CommonJS` и `UMD` отсутствуют.
Компоненты, функции и типы импортируются из корня пакета:

```ts
import { DataTable, DataTableColumn, createTypedTable } from 'vue-datatables-182'
```

Стили подключаются отдельно:

```ts
import 'vue-datatables-182/dist/index.css'
```

Декларации TypeScript находятся в `dist/index.d.ts` и подключаются автоматически.
Сборка преобразует синтаксис JavaScript и CSS, но не добавляет полифиллы API
браузера.

## Экспортируемые значения

Из корня пакета экспортируются:

- `DataTable`, `DataTableColumn`, `VueDatatables182`;
- `createTypedTable<T>()`;
- `Source`, `SortDirection`, `TextAlign`, `Sticky`;
- `defaultMessages`, `defaultRequestAdapter`, `defaultResponseAdapter`.

Строковые константы `Source`, `SortDirection`, `TextAlign` и `Sticky` также
доступны как типы.

## Экспортируемые типы

| Группа                    | Типы                                                                                                                        |
| ------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| Таблица                   | `DataTableProps<T>`, `DataTableSlots`, `DataTableEmits<T>`, `Sort`                                                          |
| Колонка                   | `DataTableColumnProps`, `DataTableColumnSlots<T>`, `CellSlotProps<T>`, `HeaderSlotProps`                                    |
| Элементы управления       | `ToolbarSlotProps`, `SearchSlotProps`, `PaginationSlotProps`, `RowsPerPageSlotProps`                                        |
| Типизированные компоненты | `TypedTable<T>`, `TypedDataTable<T>`, `TypedDataTableColumn<T>`                                                             |
| Записи                    | `RowItem`, `RowValue`, `RowKey`, `RowKeySelector<T>`                                                                        |
| Сообщения и плагин        | `TableMessages`, `PageDetailsContext`, `PluginOptions`                                                                      |
| Удалённый режим           | `TableFilter`, `RequestContext`, `BuiltRequest`, `RequestAdapter`, `BuiltResponse<T>`, `ResponseAdapter<T>`, `TableData<T>` |
| События запросов          | `RequestStartPayload`, `RequestSuccessPayload<T>`, `RequestErrorPayload`, `RequestEndPayload`                               |
| События строк             | `RowClickPayload<T>`, `SelectionChangePayload<T>`                                                                           |

Внутренние модули состояния, обработки данных, отображения и реестра колонок
не входят в публичный контракт. Их прямой импорт не поддерживается.

## Функциональные границы

Версия `2.0` поддерживает локальный и удалённый режимы, одну активную сортировку,
поиск, пагинацию, выбор записей текущей страницы, закрепление колонок и заголовка,
локализацию, пользовательские состояния и серверный рендеринг.

В публичный контракт не входят:

- поддержка `Vue 2`;
- перенос выбора между страницами;
- несколько одновременно активных сортировок;
- виртуализация и древовидные строки;
- экспорт и редактирование данных;
- группировка и перестановка колонок;
- встроенный поллинг.

Расширение этих возможностей требует отдельного изменения публичного контракта.
