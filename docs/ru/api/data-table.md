<script setup lang="ts">
import lifecycleUrl from '../../assets/lifecycle.svg?url'
</script>

# `DataTable`

`DataTable` координирует источник записей, состояние и отображение таблицы.
Колонки объявляются внутри компонента через `DataTableColumn`.

[Публичный API](/ru/api/) · [Колонки](data-table-column.md) ·
[Состояние](state.md) · [Режим `remote`](remote.md) ·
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
      src="../../assets/lifecycle.svg"
    >
  </a>
</div>

## Структура интерфейса

![Панели, колонки, ячейки и состояния таблицы](../../assets/ui-highlight.svg)

Служебные колонки нумерации и выбора создаются компонентом. Действия над записью
оформляются обычной колонкой со слотом `cell`; отдельного слота действий нет.
Слоты состояний заменяют область строк, не затрагивая заголовок и панели.

## Параметры

| Параметр                  | Тип                         | По умолчанию и поведение                                                               |
| ------------------------- | --------------------------- | -------------------------------------------------------------------------------------- |
| `locale`                  | `string`                    | Конфигурация приложения или `'en'`; встроены локали `en` и `ru`                        |
| `messages`                | `TableMessagesResolver`     | Функция точечного переопределения сообщений для эффективной локали                     |
| `source`                  | `local` или `remote`        | `'remote'`; определяет обработку `items` в браузере или получение записей с сервера    |
| `items`                   | `readonly RowItem[]`        | `[]`; исходный массив записей режима `local`                                           |
| `url`                     | `string`                    | `undefined`; в режиме `remote` требуется непустой адрес                                |
| `filter`                  | `TableFilter`               | `{}`; добавляется в тело запроса режима `remote`, в режиме `local` не используется     |
| `requestAdapter`          | `RequestAdapter`            | Адаптер из параметра, конфигурации приложения или `defaultRequestAdapter`              |
| `responseAdapter`         | `ResponseAdapter<T>`        | Адаптер из параметра, конфигурации приложения или `defaultResponseAdapter`             |
| `pagination`              | `boolean`                   | `true`; включает разбиение на страницы, выбор размера страницы и навигацию             |
| `page`                    | `number`                    | `undefined`; текущая страница в управляемом состоянии                                  |
| `defaultPage`             | `number`                    | `1`; начальная страница для внутреннего состояния                                      |
| `rowsPerPageCount`        | `number`                    | `undefined`; размер страницы в управляемом состоянии                                   |
| `defaultRowsPerPageCount` | `number`                    | `25`; начальный размер страницы для внутреннего состояния                              |
| `rowsPerPageOptions`      | `readonly number[]`         | `[10, 25, 50, 100]`; варианты встроенного выбора размера страницы                      |
| `search`                  | `boolean`                   | `true`; включает поле поиска и применение `searchQuery`                                |
| `searchQuery`             | `string`                    | `undefined`; поисковый запрос в управляемом состоянии                                  |
| `defaultSearchQuery`      | `string`                    | `''`; начальный поисковый запрос для внутреннего состояния                             |
| `sort`                    | `Sort`                      | `undefined`; сортировка в управляемом состоянии, `null` означает отсутствие сортировки |
| `defaultSort`             | `Sort`                      | `null`; начальная сортировка для внутреннего состояния                                 |
| `rowKey`                  | `RowKeySelector<RowItem>`   | Обязательное имя поля или функция, возвращающая уникальный ключ записи                 |
| `selection`               | `boolean`                   | `false`; добавляет колонку с флажками выбора                                           |
| `selectedRowKeys`         | `readonly RowKey[]`         | `undefined`; выбранные ключи в управляемом состоянии                                   |
| `defaultSelectedRowKeys`  | `readonly RowKey[]`         | `[]`; начальные выбранные ключи для внутреннего состояния                              |
| `allowSelectAll`          | `boolean`                   | `true`; разрешает флажок выбора видимых строк в заголовке                              |
| `selectionLimit`          | `number` или `null`         | `1000`; `0` запрещает выбор, `null` снимает ограничение                                |
| `rowsClickable`           | `boolean`                   | `false`; включает взаимодействие со строкой и событие `rowClick`                       |
| `selectOnRowClick`        | `boolean`                   | `false`; меняет выбор при нажатии на строку, требует `rowsClickable` и `selection`     |
| `showPageDetails`         | `boolean`                   | `true`; показывает диапазон видимых записей и общее количество                         |
| `scrollX`                 | `boolean`                   | `false`; включает горизонтальную прокрутку и расчёт ширины по содержимому колонок      |
| `stickyHeader`            | `boolean`                   | `false`; закрепляет заголовок внутри прокручиваемой области                            |
| `verticalBorders`         | `boolean`                   | `false`; показывает вертикальные границы колонок                                       |
| `striped`                 | `boolean`                   | `false`; чередует фон строк                                                            |
| `density`                 | `compact` или `comfortable` | `comfortable`; определяет вертикальные отступы ячеек и высоту элементов управления     |
| `numbering`               | `boolean`                   | `false`; добавляет служебную колонку с порядковым номером строки                       |

В режиме `local` поиск, сортировка и пагинация выполняются в браузере над массивом
`items`. В режиме `remote` компонент отправляет запрос по адресу `url` и формирует
строки из ответа сервера. Форматы запросов и ответов описаны в
[руководстве по режиму `remote`](remote.md).

При `pagination=false` компонент не выводит выбор размера страницы и навигацию.
В режиме `local` отображается весь результат поиска, а из запроса режима `remote`
исключаются поля `page` и `perPage`.

## Слоты

| Слот                   | Передаваемые данные            | Назначение                                      |
| ---------------------- | ------------------------------ | ----------------------------------------------- |
| `default`              | Нет                            | Объявления колонок                              |
| `topLeftBeforeActions` | `ToolbarSlotProps`             | Содержимое перед поиском                        |
| `topLeftAfterActions`  | `ToolbarSlotProps`             | Содержимое после поиска                         |
| `topRight`             | `ToolbarSlotProps`             | Правая часть верхней панели                     |
| `search`               | `{ value, setValue }`          | Поле поиска                                     |
| `rowsPerPage`          | `{ value, options, setValue }` | Выбор размера страницы                          |
| `pagination`           | `{ page, pageCount, setPage }` | Навигация по страницам                          |
| `empty`                | Нет                            | Исходный источник не содержит записей           |
| `noResults`            | Нет                            | После поиска или фильтрации не осталось записей |
| `loading`              | Нет                            | Пользовательское состояние загрузки             |
| `error`                | `{ error, retry }`             | Ошибка и повтор текущего запроса                |

### Верхняя панель

`ToolbarSlotProps` содержит:

- `selectedCount: number` — количество выбранных видимых записей;
- `loading: boolean` — признак активного запроса;
- `clearSelection: () => void` — очистка выбора;
- `reload: () => Promise<void>` — повторная обработка `items` или новый запрос
  режима `remote`.

### Элементы управления

Слот `search` получает поисковый запрос и функцию `setValue`. Слот `rowsPerPage`
получает текущий размер страницы, нормализованный список вариантов и функцию
`setValue`. Слот `pagination` получает текущую страницу, количество страниц
и функцию `setPage`.

Пользовательский слот полностью заменяет соответствующий встроенный элемент.
Визуальная интеграция внешних элементов описана в
[руководстве по оформлению](../guides/customization.md).

Слот `empty` используется, когда исходный источник не содержит записей. Слот
`noResults` отображается, если записи в источнике есть, но поиску или серверной
фильтрации не соответствует ни одна из них. В режиме `remote` различие определяется
счётчиками `total` и `filtered` из ответа сервера. Оба слота заменяют только область
строк; заголовок и панели остаются на месте.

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
[руководстве по режиму `remote`](remote.md#отмена-и-события).

## Методы экземпляра

| Метод                     | Поведение                                                                                         |
| ------------------------- | ------------------------------------------------------------------------------------------------- |
| `reload(): Promise<void>` | Повторно обрабатывает `items` в режиме `local` или принудительно создаёт запрос в режиме `remote` |
| `clearSelection(): void`  | Очищает внутреннее состояние выбора или отправляет `update:selectedRowKeys` с пустым массивом     |

Ссылка на экземпляр типизируется как `InstanceType<typeof DataTable>`.

В режиме `remote` метод `reload()` не сравнивает новый запрос с предыдущим.
Возвращаемый `Promise` завершается после успеха, ошибки или отмены; ошибка доступна
через состояние компонента и событие `requestError`, а не через отклонение `Promise`.

## Управление состоянием

Текущая страница, размер страницы, поисковый запрос, сортировка и выбранные ключи
могут храниться внутри `DataTable` или передаваться управляемыми параметрами.

| Состояние       | Начальный параметр        | Управляемый параметр |
| --------------- | ------------------------- | -------------------- |
| Страница        | `defaultPage`             | `page`               |
| Размер страницы | `defaultRowsPerPageCount` | `rowsPerPageCount`   |
| Поиск           | `defaultSearchQuery`      | `searchQuery`        |
| Сортировка      | `defaultSort`             | `sort`               |
| Выбранные ключи | `defaultSelectedRowKeys`  | `selectedRowKeys`    |

Начальный параметр читается один раз при создании экземпляра и далее изменяется
во внутреннем состоянии. Если передан управляемый параметр, источником значения
становится родительский компонент, а пользовательские действия отправляют
соответствующее событие `update:*`. Нормализация и зависимые изменения страницы
и выбора подробно описаны в [руководстве по состоянию](state.md).

## Сообщения и локализация

Локаль задаётся параметром `locale`. Приоритет значения: параметр `DataTable` →
конфигурация приложения → `'en'`. В пакет входят полные английский (`en`) и
русский (`ru`) словари. Для неизвестной локали основой становится английский
словарь, поэтому приложение может добавить любой язык через `messages`.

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

`messages` — функция типа `TableMessagesResolver`, которая получает эффективную
локаль и возвращает `Partial<TableMessages>`. Приоритет сообщений: функция
компонента → функция из конфигурации приложения → встроенный словарь выбранной
локали → английский словарь. Значения `undefined` не перекрывают следующий уровень.

Настройки по умолчанию для всех таблиц задаются при установке плагина:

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

Конфигурация плагина не является реактивным переключателем. Для смены языка во
время работы приложения передайте реактивное значение в параметр таблицы:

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

Сообщения только для доступности явно заканчиваются на `AriaLabel`:
`tableAriaLabel`, `searchAriaLabel`, `paginationAriaLabel`,
`firstPageAriaLabel`, `previousPageAriaLabel`, `nextPageAriaLabel`,
`lastPageAriaLabel`, `pageAriaLabel`, `sortAriaLabel`, `selectAllAriaLabel`,
`selectRowAriaLabel`, `numberingAriaLabel` и `selectionAriaLabel`. Они задают
доступные имена, но не выводят визуальные заголовки. Функциями являются
`pageAriaLabel`, `sortAriaLabel` и `selectRowAriaLabel`.

`activateRowLabel` задаёт текст служебной кнопки активации кликабельной строки.
Кнопка скрыта в обычном состоянии, доступна с клавиатуры и становится видимой
при получении фокуса, поэтому этот ключ не относится к `aria-label`.

Видимые сообщения: `searchPlaceholder`, `clearSearch`, `rowsPerPage`, `loading`,
`empty`, `noResults`, `error`, `retry` и функция `pageDetails`. `clearSearch`
также используется как доступное имя кнопки, поскольку тот же текст показывается
в стандартном состоянии отсутствия результатов.

Экспортируются `englishMessages`, `russianMessages` и `defaultMessages`;
`defaultMessages` совпадает с английским словарём. Слоты состояний имеют
приоритет над соответствующими стандартными сообщениями.
