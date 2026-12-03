<script setup lang="ts">
import lifecycleUrl from '../assets/lifecycle.svg?url'
</script>

# Таблица `DataTable`

`DataTable` координирует источник записей, состояние и отображение таблицы.
Колонки объявляются внутри компонента через `DataTableColumn`.

[Публичный API](README.md) · [Колонки](data-table-column.md) ·
[Состояние](state.md) · [Удалённый режим](remote.md) ·
[Типизация](../guides/typed-table.md) · [Оформление](../guides/customization.md)

## Жизненный цикл

<div class="lifecycle-diagram">
  <a
    aria-label="Открыть схему жизненного цикла в полном размере"
    :href="lifecycleUrl"
    rel="noopener"
    target="_blank"
  >
    <img
      alt="Инициализация, обработка данных, обновления и размонтирование DataTable"
      src="../assets/lifecycle.svg"
    >
  </a>
</div>

## Структура интерфейса

![Панели, колонки, ячейки и состояния таблицы](../assets/ui-highlight.svg)

Нумерация и выбор создаются самой таблицей. Действия записи оформляются обычной
колонкой со слотом `cell`; отдельного слота действий нет. Слоты состояний заменяют
область строк, сохраняя заголовок и панели таблицы.

## Параметры

| Параметр                  | Тип                         | Значение по умолчанию и ограничения                                   |
| ------------------------- | --------------------------- | --------------------------------------------------------------------- |
| `messages`                | `Partial<TableMessages>`    | конфигурация приложения / `defaultMessages`                           |
| `source`                  | `local` или `remote`        | `'remote'`                                                            |
| `items`                   | `readonly RowItem[]`        | `[]`; используется только в локальном режиме                          |
| `url`                     | `string`                    | `undefined`; непустой URL обязателен в удалённом режиме               |
| `filter`                  | `TableFilter`               | `{}`; JSON-совместимые значения, только для удалённого режима         |
| `requestAdapter`          | `RequestAdapter`            | конфигурация приложения / стандартный адаптер                         |
| `responseAdapter`         | `ResponseAdapter<T>`        | конфигурация приложения / стандартный адаптер                         |
| `pagination`              | `boolean`                   | `true`                                                                |
| `page`                    | `number`                    | `undefined`; управляемый режим                                        |
| `defaultPage`             | `number`                    | `1`                                                                   |
| `rowsPerPageCount`        | `number`                    | `undefined`; управляемый режим                                        |
| `defaultRowsPerPageCount` | `number`                    | `25`                                                                  |
| `rowsPerPageOptions`      | `readonly number[]`         | `[10, 25, 50, 100]`                                                   |
| `search`                  | `boolean`                   | `true`                                                                |
| `searchQuery`             | `string`                    | `undefined`; управляемый режим                                        |
| `defaultSearchQuery`      | `string`                    | `''`                                                                  |
| `sort`                    | `Sort`                      | `undefined`; управляемый режим, `null` означает отсутствие сортировки |
| `defaultSort`             | `Sort`                      | `null`                                                                |
| `rowKey`                  | `RowKeySelector<RowItem>`   | обязательный: имя поля записи или функция получения ключа             |
| `selection`               | `boolean`                   | `false`                                                               |
| `selectedRowKeys`         | `readonly RowKey[]`         | `undefined`; управляемый режим                                        |
| `defaultSelectedRowKeys`  | `readonly RowKey[]`         | `[]`                                                                  |
| `allowSelectAll`          | `boolean`                   | `true`                                                                |
| `selectionLimit`          | `number` или `null`         | `1000`; `0` запрещает выбор, `null` снимает ограничение               |
| `rowsClickable`           | `boolean`                   | `false`                                                               |
| `selectOnRowClick`        | `boolean`                   | `false`; требует `rowsClickable` и `selection`                        |
| `showPageDetails`         | `boolean`                   | `true`                                                                |
| `scrollX`                 | `boolean`                   | `false`                                                               |
| `stickyHeader`            | `boolean`                   | `false`; заголовок закрепляется относительно области прокрутки        |
| `verticalBorders`         | `boolean`                   | `false`                                                               |
| `striped`                 | `boolean`                   | `false`                                                               |
| `density`                 | `compact` или `comfortable` | `comfortable`                                                         |
| `numbering`               | `boolean`                   | `false`                                                               |

Локальный режим использует `items` и выполняет обработку в браузере. Удалённый
режим использует `url`, адаптеры и серверный ответ. Полный контракт запросов
описан в [руководстве удалённого режима](remote.md).

## Слоты

| Слот                   | Передаваемые данные            | Назначение                           |
| ---------------------- | ------------------------------ | ------------------------------------ |
| `default`              | Нет                            | Объявления колонок                   |
| `topLeftBeforeActions` | `ToolbarSlotProps`             | Содержимое перед поиском             |
| `topLeftAfterActions`  | `ToolbarSlotProps`             | Содержимое после поиска              |
| `topRight`             | `ToolbarSlotProps`             | Правая часть верхней панели          |
| `search`               | `{ value, setValue }`          | Поле поиска                          |
| `rowsPerPage`          | `{ value, options, setValue }` | Выбор количества записей на странице |
| `pagination`           | `{ page, pageCount, setPage }` | Навигация по страницам               |
| `empty`                | Нет                            | Источник не содержит записей         |
| `noResults`            | Нет                            | Записи не соответствуют запросу      |
| `loading`              | Нет                            | Пользовательское состояние загрузки  |
| `error`                | `{ error, retry }`             | Ошибка и повтор текущего запроса     |

### Верхняя панель

`ToolbarSlotProps` содержит:

- `selectedCount: number` — количество выбранных видимых записей;
- `loading: boolean` — признак активного запроса;
- `clearSelection: () => void` — очистка выбора;
- `reload: () => Promise<void>` — повторная обработка текущего источника.

### Элементы управления

Слот `search` получает поисковую строку и `setValue`. Слот `rowsPerPage` получает
текущее количество записей, нормализованный список вариантов и `setValue`. Слот
`pagination` получает текущую страницу, количество страниц и `setPage`.

Пользовательский слот полностью заменяет соответствующий встроенный элемент.
Визуальная интеграция внешних элементов описана в
[руководстве по оформлению](../guides/customization.md).

## События

| Событие                   | Данные события                                                     |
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

Имена событий в TypeScript записываются в `camelCase`. В шаблонах используются
дефисы: `@row-click`, `@selection-change`, `@request-success`.

`rowClick` отправляется только при `rowsClickable=true`. Кнопка или ссылка внутри
слота `cell` использует `@click.stop`, если нажатие не должно запускать обработчик
строки. Последовательность событий запросов описана в
[руководстве удалённого режима](remote.md#отмена-и-события).

## Методы экземпляра

| Метод                     | Поведение                                                                            |
| ------------------------- | ------------------------------------------------------------------------------------ |
| `reload(): Promise<void>` | Повторно обрабатывает текущий источник и завершается после успеха, ошибки или отмены |
| `clearSelection(): void`  | Очищает автономный выбор или отправляет `update:selectedRowKeys` с пустым массивом   |

Ссылка на экземпляр типизируется как `InstanceType<typeof DataTable>`.

## Управление состоянием

Страница, количество записей на странице, поиск, сортировка и выбранные ключи
могут храниться внутри таблицы или управляться родительским компонентом.

| Состояние                      | Начальный параметр        | Управляемый параметр |
| ------------------------------ | ------------------------- | -------------------- |
| Страница                       | `defaultPage`             | `page`               |
| Количество записей на странице | `defaultRowsPerPageCount` | `rowsPerPageCount`   |
| Поиск                          | `defaultSearchQuery`      | `searchQuery`        |
| Сортировка                     | `defaultSort`             | `sort`               |
| Выбранные ключи                | `defaultSelectedRowKeys`  | `selectedRowKeys`    |

Начальный параметр читается один раз. Переданный управляемый параметр становится
источником значения, а изменения отправляются через соответствующее событие
`update:*`. Подробные правила нормализации, зависимых переходов и выбора находятся
в [руководстве по состоянию](state.md).

## Сообщения и локализация

Стандартные подписи задаются объектом `messages`. Приоритет значений:
параметр таблицы → конфигурация приложения → `defaultMessages`. Допустим частичный
объект; отсутствующие значения наследуются со следующего уровня.

Функциями задаются сообщения `page`, `sort`, `selectRow`, `activateRow` и
`pageDetails`. Остальные ключи: `tableLabel`, `search`, `searchPlaceholder`,
`clearSearch`, `rowsPerPage`, `pagination`, `firstPage`, `previousPage`,
`nextPage`, `lastPage`, `selectAll`, `numbering`, `selection`, `loading`, `empty`,
`noResults`, `error` и `retry`.

Тип объекта — `Partial<TableMessages>`. Слоты состояний имеют приоритет над
соответствующими стандартными сообщениями.
