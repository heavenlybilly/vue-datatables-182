# Переход с `1.x` на `2.0`

Версия `2.0` предназначена для `Vue ^3.5.0` и использует `Composition API`.
Пакет поставляется в формате `ESM`; сборки `CommonJS` и `UMD` отсутствуют.
Приложения на `Vue 2` продолжают использовать версию `1.x`.

Руководство предназначено только для перехода существующего приложения с `1.x`.
Новое подключение пакета описано в разделе [«Начало работы»](getting-started.md).

Переход затрагивает регистрацию компонентов, состояние `DataTable`, выбор строк,
описание колонок, обмен с сервером, события и публичные типы. Обновления одной
зависимости недостаточно: прежние имена и формы данных не сохраняются как
псевдонимы.

Примеры `1.x` отмечены как `ts2` и `vue2`. Рядом с ними приведён эквивалентный
код для `2.0`.

## Изменение контракта локализации

В актуальном API английский язык используется по умолчанию, а встроенная
локаль выбирается параметром `locale` со значением `en` или `ru`. Прежний объект
`messages` заменён функцией, которая получает эффективную локаль:

```vue2
<DataTable :messages="{ empty: 'Нет записей.' }" />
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

Та же форма используется в конфигурации плагина. Если приложению достаточно
встроенного перевода, `messages` не требуется:

```ts
import { createApp } from 'vue'
import { VueDatatables182 } from 'vue-datatables-182'

const app = createApp({})

app.use(VueDatatables182, { locale: 'ru' })
```

Неизвестная локаль получает английский fallback. Для реактивного переключения
языка приложение передаёт текущее значение в prop `locale`; конфигурация плагина
задаёт только значение по умолчанию.

Ключи сообщений, используемые только для доступности, получили суффикс
`AriaLabel`: например, `tableLabel` заменён на `tableAriaLabel`, `search` — на
`searchAriaLabel`, `page` — на `pageAriaLabel`, а `sort` — на `sortAriaLabel`.
То же правило применяется к подписям пагинации, выбора и нумерации. Текст
фокусируемой кнопки активации строки переименован в `activateRowLabel`, поскольку
это содержимое кнопки, а не `aria-label`. Полный список приведён в
[справочнике `DataTable`](../api/data-table.md).

## Быстрая карта изменений

Карта показывает новые имена и эквиваленты прежнего API. Поведение изменённых
параметров и примеры перехода приведены в тематических разделах ниже.

### Окружение и подключение

| `1.x`                          | `2.0`                                   |
| ------------------------------ | --------------------------------------- |
| `Vue 2`, `Vue.use`             | `Vue ^3.5.0`, `createApp(...).use(...)` |
| Файлы `.es.js` и `.umd.js`     | Импорт из корня пакета                  |
| `DataTable`, `DataTableColumn` | Те же компоненты                        |
| `csrfToken`                    | Параметр плагина в пределах приложения  |
| `registerGlobally`             | Удалён; компоненты импортируются явно   |
| `dist/index.css`               | Тот же путь к стилям                    |

### Параметры и состояние

| `1.x`                                     | `2.0`                                          |
| ----------------------------------------- | ---------------------------------------------- |
| `filters`                                 | `filter`                                       |
| `searching`                               | `search`                                       |
| `showRangeInfo`                           | `showPageDetails`                              |
| `rowSelection`                            | `selection`                                    |
| `disallowSelectAll`                       | `allowSelectAll` с обратным значением          |
| `rowsPerPageCount` как начальное значение | `defaultRowsPerPageCount`                      |
| `orderBy`, `orderDirection`               | `sort` или `defaultSort` с `{ by, direction }` |
| Массив выбранных объектов                 | `selectedRowKeys` или `defaultSelectedRowKeys` |

Параметры `source`, `items`, `url`, `pagination`, `rowsPerPageOptions`,
`numbering`, `rowsClickable` и `selectOnRowClick` сохраняются. Для режима `remote`
обязателен непустой `url`.

### Колонки и слоты

| `1.x`                                  | `2.0`                                                        |
| -------------------------------------- | ------------------------------------------------------------ |
| `orderable`                            | `sortable`                                                   |
| `fixedColumnsStart`, `fixedColumnsEnd` | `sticky="left"` или `sticky="right"` у колонки               |
| Параметр и слот `actions`              | Обычная `DataTableColumn` со слотом `cell`                   |
| `cell` с `{ item, index, number }`     | `cell` с `{ item, key, index, number }`                      |
| Декодирование `HTML`-сущностей         | Обычный текст либо явное преобразование в `value` или `cell` |

Параметры `field`, `title`, `width`, `textAlign` и `searchable` сохраняются.
Слоты `topLeftBeforeActions`, `topLeftAfterActions` и `topRight` также сохранены
и дополнены параметрами контекста.

### События и методы

| `1.x`                          | `2.0`                                                          |
| ------------------------------ | -------------------------------------------------------------- |
| `update:selected-rows`         | `update:selectedRowKeys` и `selectionChange`                   |
| `row-click`                    | `rowClick` с `{ key, item }`                                   |
| `loading-start`, `loading-end` | `requestStart`, `requestSuccess`, `requestError`, `requestEnd` |
| `reload`                       | `reload(): Promise<void>`                                      |
| `deselectAllRows`              | `clearSelection()`                                             |

### Запросы и типы

| `1.x`                         | `2.0`                                             |
| ----------------------------- | ------------------------------------------------- |
| `method`, `defaultMethod`     | `requestAdapter`, стандартный метод — `POST`      |
| Произвольная структура ответа | `responseAdapter` → `{ items, total, filtered? }` |
| Типы с префиксом `DT`         | Именованные типы из корня пакета                  |

Старые имена не сохраняются как псевдонимы. Полный контракт доступен в
справочниках [таблицы](../api/data-table.md), [колонок](../api/data-table-column.md),
[состояния](../api/state.md) и [HTTP-запросов](../api/remote.md).

## Подключение компонентов

Регистрация в `Vue 2`:

```ts2
import Vue from 'vue'
import { VueDatatables182 } from 'vue-datatables-182'
Vue.use(VueDatatables182, { registerGlobally: true, defaultMethod: 'GET' })
```

В `Vue 3` компоненты импортируются непосредственно в месте использования.
Плагин настраивает только общие значения в пределах экземпляра приложения:

```ts
import { createApp } from 'vue'
import { VueDatatables182 } from 'vue-datatables-182'
import 'vue-datatables-182/dist/index.css'
import App from './App.vue'

createApp(App).use(VueDatatables182, { csrfToken: 'token' }).mount('#app')
```

`DataTable` и `DataTableColumn` плагином глобально не регистрируются. Для работы
компонентов установка плагина не требуется. Готовый файл стилей подключается
отдельным импортом.

Настройки адаптеров, сообщений и `CSRF` изолированы в пределах приложения.
При серверном рендеринге для каждого запроса создаётся отдельный экземпляр
приложения; конфигурация одного экземпляра не изменяет конфигурацию другого.

## Состояние и выбор строк

В `2.0` начальные и управляемые значения разделены. В состоянии выбора хранятся
стабильные ключи записей, поэтому каждому экземпляру `DataTable` требуется `rowKey`.

Фрагмент старого шаблона:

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
  <data-table-column field="name" orderable title="Имя" />
</data-table>
```

В новом примере страница, поиск и сортировка хранятся во внутреннем состоянии
`DataTable`, а выбранные ключи передаются через `v-model:selected-row-keys`:

```vue
<script setup lang="ts">
import { ref, useTemplateRef } from 'vue'
import {
  DataTable,
  DataTableColumn,
  type RowKey,
  type SelectionChangePayload,
} from 'vue-datatables-182'
import 'vue-datatables-182/dist/index.css'

const users = [
  { id: 1, name: 'Анна' },
  { id: 2, name: 'Борис' },
]
const selectedKeys = ref<RowKey[]>([])
const selectedNames = ref<string[]>([])

const table = useTemplateRef<InstanceType<typeof DataTable>>('table')

function selectionChanged({ items }: SelectionChangePayload) {
  selectedNames.value = items.map((item) => String(item.name))
}
async function refresh() {
  await table.value?.reload()
}
function clear() {
  table.value?.clearSelection()
}
</script>

<template>
  <button
    type="button"
    @click="refresh"
  >
    Обновить
  </button>
  <button
    type="button"
    @click="clear"
  >
    Снять выбор
  </button>
  <output aria-label="Выбранные имена">{{ selectedNames.join(', ') }}</output>
  <DataTable
    ref="table"
    v-model:selected-row-keys="selectedKeys"
    :default-rows-per-page-count="10"
    :default-sort="{ by: 'name', direction: 'asc' }"
    :items="users"
    row-key="id"
    selection
    source="local"
    @selection-change="selectionChanged"
  >
    <DataTableColumn
      key="name"
      field="name"
      title="Имя"
      searchable
      sortable
    />
  </DataTable>
</template>
```

### Начальные и управляемые значения

В `1.x` один параметр мог использоваться как начальное значение. В `2.0`
начальный параметр и управляемое значение имеют разные имена:

| Состояние       | Начальный параметр        | Управляемый параметр |
| --------------- | ------------------------- | -------------------- |
| Страница        | `defaultPage`             | `page`               |
| Размер страницы | `defaultRowsPerPageCount` | `rowsPerPageCount`   |
| Поиск           | `defaultSearchQuery`      | `searchQuery`        |
| Сортировка      | `defaultSort`             | `sort`               |
| Выбранные ключи | `defaultSelectedRowKeys`  | `selectedRowKeys`    |

Начальные параметры читаются один раз при создании экземпляра и далее изменяются
во внутреннем состоянии. Если передан управляемый параметр, пользовательское
действие отправляет соответствующее событие `update:*`, а новое значение
применяется после обновления параметра родительским компонентом.

Способ хранения определяется отдельно для каждого поля и не меняется в течение
жизненного цикла экземпляра. Значение `sort=null` означает управляемое состояние
без активной сортировки.

### Ключи и выбранные записи

Параметр `rowKey` обязателен и определяет для каждой записи уникальную строку
или конечное число, отличное от `NaN`, `Infinity` и `-Infinity`. Индекс строки
не подходит для стабильного выбора, поскольку меняется после сортировки и
фильтрации. В состоянии выбора хранятся ключи, а не объекты записей. Событие
`selectionChange` передаёт обе коллекции: `keys` и `items`.

Выбор ограничен текущей страницей и очищается при изменении страницы, её размера,
поиска или сортировки. Сохранение выбора при переходе между страницами не входит
в контракт `DataTable`.

### Методы экземпляра

Метод `reload()` возвращает `Promise<void>`. Завершение ожидания означает окончание
операции, включая ошибку или отмену. Ошибка запроса передаётся через `requestError`,
а не через отклонение результата `reload()`.

Метод `deselectAllRows` заменён на `clearSelection()`. При управляемом состоянии
он отправляет `update:selectedRowKeys` с пустым массивом; состояние изменяется
после обновления параметра родительским компонентом.
`useTemplateRef<InstanceType<typeof DataTable>>('table')` связывает тип экземпляра
с атрибутом `ref="table"`.

## Колонки

### Колонка действий

Прежние параметр `actions` и слот `actions` заменяются обычной колонкой
`DataTableColumn` с явным `key="actions"` и слотом `cell`. Для кнопок внутри
ячейки используется `@click.stop`, если нажатие не должно выбирать строку
или вызывать её обработчик. Пример находится в
[справочнике колонок](../api/data-table-column.md).

### Закрепление колонок

Параметры `fixedColumnsStart` и `fixedColumnsEnd` заменены настройками
`sticky="left"` и `sticky="right"` у конкретных колонок. Закреплённой колонке
нужна положительная фиксированная ширина в `px`; значения `%`, `auto`, `fr`
и выражения `calc()` для неё не подходят.

### Ключи и значения колонок

Колонки, определённые только через `value` или слот `cell`, требуют явного
непустого строкового `key`. Поле `sort.by` содержит ключ колонки. Если ключ
не задан, для колонки с `field="name"` он создаётся как `field:name`.
На сервер передаётся `sortField`, а при его отсутствии — `field`.

### Контекст слота `cell`

Слот `cell` получает `item`, `key`, `index` и `number`. Индекс `index`
начинается с нуля на текущей странице, а `number` учитывает пагинацию.
Функция `value` имеет приоритет над `field` для отображения, поиска и сортировки.
Слот `cell` заменяет только отображение: поиск и сортировка используют исходное
значение колонки.

### Текст и сортировка в режиме `local`

`HTML`-сущности больше не декодируются автоматически. По умолчанию содержимое
ячейки выводится как обычный текст. В режиме `local` сортируются однородные строки,
конечные числа или логические значения; `null` и `undefined` остаются в конце.
Объекты и смешанные типы не поддерживаются.

## Запросы к серверу

### Стандартный запрос

По умолчанию отправляется `POST` с телом `JSON`. Оно содержит `filter`,
а также включённые параметры страницы, поиска и сортировки. Если пагинация
отключена, поля `page` и `perPage` отсутствуют.

### Запрос `GET`

Прежняя настройка `defaultMethod='GET'` не переносится автоматически. Для сервера,
который принимает `GET`, параметры сериализуются в `URL` через `requestAdapter`:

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

Функция `getRequest` передаётся параметру `requestAdapter` у `DataTable` или
конфигурации плагина. Доступ к `window` в этом примере происходит внутри адаптера:
запрос режима `remote` начинается только после монтирования компонента. Для
запросов к другому источнику `credentials` и `headers` задаются явно.
Автоматическое добавление `csrfToken` выполняется только для `POST` к тому же
источнику. Тела `FormData` и произвольные `HTTP`-методы не поддерживаются.

### Ответ сервера

Стандартный ответ содержит `items`, `total` и необязательный `filtered`.
Поле `total` обозначает общее количество записей, а `filtered` — количество
результатов после фильтрации. При отсутствии `filtered` используется `total`.
Оба счётчика — безопасные неотрицательные целые числа, причём `filtered <= total`.
При `pagination=false` сервер возвращает весь отфильтрованный набор.

Другой формат ответа преобразуется через `ResponseAdapter<Item>`. Входные данные
имеют тип `unknown`; проверка структуры серверного `JSON` остаётся необходимой.
Безусловное приведение типа не проверяет фактический ответ.
Подробные правила изложены в [описании режима `remote`](../api/remote.md).

## События

| Прежнее событие                    | Новое событие и данные                                                    |
| ---------------------------------- | ------------------------------------------------------------------------- |
| `update:selected-rows` с объектами | `update:selectedRowKeys` с ключами; `selectionChange` с `{ keys, items }` |
| `row-click` с прежней оболочкой    | `rowClick` с `{ key, item }`                                              |
| `loading-start`                    | `requestStart` с `{ requestId, request }`                                 |
| `loading-end`                      | `requestEnd` с `{ requestId, status }`                                    |

В шаблонах имена обработчиков записываются через дефис: `@request-success`,
`@request-error`, `@request-end`, `@row-click`, `@selection-change`.
В `TypeScript` используются имена `requestSuccess`, `requestError` и другие
экспортируемые контракты событий.

Номер `requestId` увеличивается внутри экземпляра `DataTable`. Ошибка адаптера до
построения запроса не создаёт `requestStart`. Отмена завершает попытку через
`requestEnd` со статусом `aborted`. После размонтирования события не отправляются.
В режиме `local` события `HTTP`-запросов не создаются.

## Типизация и импорты

### Публичные типы

Прежние типы с префиксом `DT` заменены именованными экспортами из корня пакета:
`PluginOptions`, `RowKey`, `Sort`, `RequestAdapter`, `ResponseAdapter`
и типами данных событий. Отдельного экспорта `DataTableMethods` нет.

### Тип записи

Для строгой типизации исходные компоненты импортируются под служебными именами,
а их псевдонимам назначаются типы [`TypedDataTable<Item>` и
`TypedDataTableColumn<Item>`](typed-table.md). Типы уточняют контракты параметров,
слотов и событий, не добавляя обёрток во время выполнения. Обычные импорты
сохраняют общий тип `RowItem`.

### Пути импорта

Импорты старых файлов `dist/vue-datatables-182.es.js` и `dist/vue-datatables-182.umd.js`
заменены импортами из `vue-datatables-182`. Стили подключаются из
`vue-datatables-182/dist/index.css`.

## Оформление и слоты

### Оформление

Настройки `Sass`, применявшиеся при сборке, заменены публичными `CSS`-переменными.
Они задаются на корневом элементе `DataTable` или наследуются от родительского контейнера.
Полный список находится в [справочнике оформления](customization.md).

### Слоты

Слоты панели инструментов сохранены и получают `selectedCount`, `loading`,
`clearSelection` и `reload`. Старые слоты без параметров продолжают работать.
Слоты `search`, `rowsPerPage` и `pagination` заменяют соответствующие элементы
управления. Слот `header` меняет только содержимое заголовка колонки:
сортировка активируется отдельной кнопкой.

## Последовательность перехода

1. Переход приложения на `Vue ^3.5.0` и сборку `ESM`.
2. Замена путей импорта и способа регистрации компонентов.
3. Перенос переименованных параметров, событий и методов по карте изменений.
4. Добавление стабильного `rowKey` и перевод выбора с объектов на ключи.
5. Разделение начальных и управляемых значений состояния.
6. Перенос нестандартного серверного контракта в `requestAdapter` и
   `responseAdapter`.
7. Замена настроек `Sass` публичными `CSS`-переменными и обновление слотов.

После перехода приложение использует только публичные импорты из корня пакета
и не зависит от прежних имён API `1.x`, удалённых в `2.0`.
