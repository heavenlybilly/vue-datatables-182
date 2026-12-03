# vue-datatables-182

Компоненты таблицы для `Vue 3` с локальной и серверной обработкой.
Поддерживаются поиск, сортировка, пагинация, выбор строк, закрепление колонок
и заголовка, настройка оформления и строгая типизация через `TypeScript`.

Переход с `1.x` описан в
[руководстве по миграции](https://github.com/heavenlybilly/vue-datatables-182/blob/HEAD/docs/guides/migration.md).

## Требования

- `Vue ^3.5.0`.
- Сборщик с поддержкой `ESM`, например `Vite` или `Webpack 5` с обработкой `Vue`-компонентов.
- `TypeScript 5.5` или новее при использовании статической типизации.
- `Firefox 84.0` или новее; остальные браузеры указаны в [матрице совместимости](https://github.com/heavenlybilly/vue-datatables-182/blob/HEAD/docs/api/README.md#совместимость).

## Установка и подключение

Установка через `npm`:

```sh
npm install vue-datatables-182
```

Компоненты импортируются из корня пакета. Стили подключаются явно:

```ts
import { DataTable, DataTableColumn } from 'vue-datatables-182'
import 'vue-datatables-182/dist/index.css'
```

## Устройство интерфейса

![Области таблицы, слоты и элементы управления](https://raw.githubusercontent.com/heavenlybilly/vue-datatables-182/HEAD/docs/assets/ui-highlight.svg)

`DataTable` координирует источник данных, состояние запроса и отображение таблицы.
`DataTableColumn` декларативно задаёт получение значения, поведение и представление
колонки. Колонки объявляются в основном слоте таблицы.

Верхняя панель размещает поиск и пользовательские действия. Нижняя объединяет
выбор количества записей на странице, сведения о диапазоне и пагинацию. Состав панелей зависит
от параметров таблицы и переданных слотов. Слоты `loading`, `empty`, `noResults`
и `error` заменяют область данных. Действия строки оформляются обычной колонкой
со слотом `cell`.

## Основное использование

`DataTable` создаёт таблицу и принимает её общие параметры. Колонки размещаются
в основном слоте компонента и описываются через `DataTableColumn`. Каждое такое
объявление задаёт заголовок, способ получения значения и поведение одной колонки.

В примере используется тип записи `User`. Локальные компоненты аннотированы
типами `TypedDataTable<User>` и `TypedDataTableColumn<User>`, поэтому `field`
ограничивается полями `User`, а значение `item` в слоте `cell` получает тот же тип.

В качестве источника примера выбран массив в локальном режиме. Различия между
локальным и удалённым режимами описаны в следующих разделах.

```vue
<script setup lang="ts">
import { ref } from 'vue'
import {
  DataTable as BaseDataTable,
  DataTableColumn as BaseDataTableColumn,
  type SelectionChangePayload,
  type TypedDataTable,
  type TypedDataTableColumn,
} from 'vue-datatables-182'
import 'vue-datatables-182/dist/index.css'

type User = {
  id: number
  name: string
  department: string
  balance: number
}

const DataTable: TypedDataTable<User> = BaseDataTable
const DataTableColumn: TypedDataTableColumn<User> = BaseDataTableColumn

const selectedCount = ref(0)
const openedId = ref<number | null>(null)

const users: User[] = [
  { id: 1, name: 'Анна', department: 'Продажи', balance: 12500 },
  { id: 2, name: 'Борис', department: 'Поддержка', balance: 8400 },
  { id: 3, name: 'Вера', department: 'Продажи', balance: 19200 },
]

function onSelection({ keys }: SelectionChangePayload<User>) {
  selectedCount.value = keys.length
}
</script>

<template>
  <DataTable
    :default-rows-per-page-count="10"
    :items="users"
    row-key="id"
    selection
    source="local"
    @selection-change="onSelection"
  >
    <DataTableColumn
      field="name"
      searchable
      sortable
      title="Имя"
    />
    <DataTableColumn
      field="department"
      searchable
      title="Отдел"
    />
    <DataTableColumn
      field="balance"
      sortable
      text-align="right"
      title="Баланс"
    >
      <template #cell="{ item }">{{ item.balance.toFixed(2) }} ₽</template>
    </DataTableColumn>
    <DataTableColumn
      key="actions"
      title="Действия"
      width="140px"
    >
      <template #cell="{ item }">
        <button
          type="button"
          @click.stop="openedId = item.id"
        >
          Открыть
        </button>
      </template>
    </DataTableColumn>
    <template #topRight>Выбрано записей: {{ selectedCount }}</template>
  </DataTable>
  <output v-if="openedId !== null">Открыта запись № {{ openedId }}</output>
</template>
```

### Идентификация строк

Параметр `rowKey` определяет стабильный ключ записи. В примере используется поле
`id`, поэтому значением `row-key` служит его имя. Вместо имени поля может быть
передана функция, которая возвращает ключ из записи.

Ключ должен быть уникальной строкой или конечным числом. Индекс массива не
используется как запасной ключ: он меняется после сортировки и фильтрации и не
может надёжно связывать строку с выбором и обновлениями `Vue`.

### Колонки и отображение значений

Параметр `field` указывает поле записи, значение которого выводится в колонке.
`title` задаёт заголовок, а `sortable` добавляет отдельную кнопку сортировки.

Слот `cell` заменяет стандартное текстовое представление значения. В колонке
`balance` он форматирует число, не изменяя исходную запись. Колонка `actions`
не связана с полем и использует слот для размещения кнопки, поэтому ей назначен
явный ключ `actions`.

Модификатор `.stop` предотвращает передачу нажатия от кнопки строке. Это важно,
если строка кликабельна или нажатие на неё изменяет выбор.

### Выбор строк

Параметр `selection` добавляет колонку с флажками. После изменения выбора событие
`selectionChange` передаёт выбранные ключи и записи. В примере количество ключей
выводится в правой части верхней панели через слот `topRight`.

Выбор ограничен записями текущей страницы. Параметр `selectionLimit` задаёт
максимальное количество выбранных строк и по умолчанию равен `1000`.

### Типизация компонентов

Явные аннотации специализируют исходные компоненты только на уровне типов и не
создают дополнительных обёрток во время выполнения. Тип `User` распространяется
на `items`, `rowKey`, функцию `value`, события строк и слоты колонок. Полный
контракт приведён в [руководстве по типизации](https://github.com/heavenlybilly/vue-datatables-182/blob/HEAD/docs/guides/typed-table.md).

## Локальный режим

В режиме `source="local"` источником служит массив `items`. Таблица выполняет
поиск, сортировку и пагинацию в браузере, не изменяя исходный массив и его записи.
В поиск включаются только колонки с `searchable=true`. Параметр `filter` в этом
режиме не применяется. Поиск и сортировка используют значение `value` или `field`,
а не результат слота `cell`.

## Удалённый режим

Режим `source="remote"` загружает данные с сервера и используется по умолчанию.
В этом режиме обязателен непустой `url`, а параметр `items` не используется.
Стандартные адаптеры запроса и ответа позволяют подключить сервер без
дополнительной настройки, если его контракт совпадает с описанным ниже.

### Подключение

Параметр `url` задаёт адрес ресурса, а `rowKey` — способ получения уникального
ключа из каждой записи ответа. Запрос выполняется после монтирования компонента
в браузере.

```vue
<script setup lang="ts">
import {
  DataTable as BaseDataTable,
  DataTableColumn as BaseDataTableColumn,
  type TypedDataTable,
  type TypedDataTableColumn,
} from 'vue-datatables-182'
import 'vue-datatables-182/dist/index.css'

type User = {
  id: number
  name: string
}

const DataTable: TypedDataTable<User> = BaseDataTable
const DataTableColumn: TypedDataTableColumn<User> = BaseDataTableColumn
</script>

<template>
  <DataTable
    row-key="id"
    source="remote"
    url="/api/users"
  >
    <DataTableColumn
      field="name"
      sortable
      title="Имя"
    />
    <template #error="{ retry }">
      <p>Данные не удалось загрузить.</p>
      <button
        type="button"
        @click="retry"
      >
        Повторить запрос
      </button>
    </template>
  </DataTable>
</template>
```

### Стандартный запрос

`defaultRequestAdapter` отправляет `POST` с текущей страницей, количеством
записей, поиском, сортировкой и фильтром в `JSON`-теле. Изменения навигации и
сортировки применяются сразу, а поиск и фильтр — после задержки.

### Стандартный ответ

`defaultResponseAdapter` ожидает записи текущей страницы и счётчики до и после
фильтрации:

```json
{
  "items": [{ "id": 1, "name": "Анна" }],
  "total": 100,
  "filtered": 40
}
```

Полные требования к полям ответа и их проверке приведены в описании удалённого
режима.

### Переопределение адаптеров

`requestAdapter` и `responseAdapter` согласуют таблицу с другим серверным
контрактом. Они задаются для отдельной таблицы или через общую конфигурацию
приложения. Параметры таблицы имеют приоритет.

### Загрузка и ошибки

Для первой загрузки, повторного запроса и ошибки предусмотрены отдельные состояния
интерфейса. Их можно заменить слотами `loading` и `error`.

Формат стандартного запроса и ответа, сигнатуры адаптеров, правила загрузки,
отмены и обработки ошибок подробно описаны в
[руководстве по удалённому режиму](https://github.com/heavenlybilly/vue-datatables-182/blob/HEAD/docs/api/remote.md).

## Состояния без строк

Таблица различает отсутствие записей в источнике и отсутствие результатов
текущего запроса. Для этих ситуаций предусмотрены отдельные состояния:

| Состояние   | Условие                  | Значение                                                     |
| ----------- | ------------------------ | ------------------------------------------------------------ |
| `empty`     | `total=0`                | Источник не содержит записей                                 |
| `noResults` | `total>0` и `filtered=0` | Записи существуют, но не соответствуют поиску или фильтрации |

Стандартное состояние `noResults` позволяет очистить поисковую строку, если она
непуста. Сброс серверного `filter` остаётся ответственностью приложения.

Слоты `empty` и `noResults` полностью заменяют содержимое области строк для
соответствующего состояния. Заголовок, верхняя и нижняя панели при этом остаются
на месте.

## Управление состоянием

Страница, количество записей на странице, поиск, сортировка и выбор могут
храниться внутри таблицы или управляться родительским компонентом. Для каждого
поля режим выбирается независимо: параметры `default*` задают начальное значение,
а соответствующие `v-model` превращают поле в управляемое.

Сигнатуры моделей, правила нормализации, переходов и порядок событий приведены в
[руководстве по состоянию](https://github.com/heavenlybilly/vue-datatables-182/blob/HEAD/docs/api/state.md).

## Оформление

Оформление таблицы строится на публичных `CSS`-переменных. Они задаются на
`DataTable` или наследуются от родительского элемента:

```css
.orders-table {
  --dt182-checkbox-color: #48642d;
  --dt182-focus-color: #48642d;
  --dt182-row-selected-background: #edf4e5;
  --dt182-border-radius: 0.25rem;
}
```

Параметр `density` меняет плотность интерфейса, а слоты позволяют подключить
элементы управления из дизайн-системы приложения. Полный список переменных,
устойчивых классов и правил наследования приведён в
[руководстве по оформлению](https://github.com/heavenlybilly/vue-datatables-182/blob/HEAD/docs/guides/customization.md).

## Общая конфигурация приложения

`DataTable` и `DataTableColumn` работают без установки плагина. В этом случае
компоненты импортируются непосредственно в файле, где используется таблица.
Стандартные сообщения и адаптеры применяются автоматически.

Плагин `VueDatatables182` нужен, когда общие сообщения, адаптеры или `CSRF`-токен
должны задаваться один раз для всего приложения:

```ts
import { createApp } from 'vue'
import { VueDatatables182 } from 'vue-datatables-182'
import 'vue-datatables-182/dist/index.css'
import App from './App.vue'

createApp(App).use(VueDatatables182, { csrfToken: 'token' }).mount('#app')
```

Параметры конкретной таблицы имеют приоритет над значениями плагина. Полный
состав параметров конфигурации приведён в [публичном API](https://github.com/heavenlybilly/vue-datatables-182/blob/HEAD/docs/api/README.md).

## Документация

| Руководство                                                                                              | Содержание                                                |
| -------------------------------------------------------------------------------------------------------- | --------------------------------------------------------- |
| [Таблица](https://github.com/heavenlybilly/vue-datatables-182/blob/HEAD/docs/api/data-table.md)          | Параметры, слоты, события, методы и сообщения             |
| [Колонки](https://github.com/heavenlybilly/vue-datatables-182/blob/HEAD/docs/api/data-table-column.md)   | Значения, ключи, отображение и закрепление                |
| [Типизация](https://github.com/heavenlybilly/vue-datatables-182/blob/HEAD/docs/guides/typed-table.md)    | Локальные типизированные компоненты и ограничения типов   |
| [Оформление](https://github.com/heavenlybilly/vue-datatables-182/blob/HEAD/docs/guides/customization.md) | `CSS`-переменные, плотность и внешние элементы управления |
| [Состояние](https://github.com/heavenlybilly/vue-datatables-182/blob/HEAD/docs/api/state.md)             | Управляемый и автономный режимы, нормализация и переходы  |
| [Удалённый режим](https://github.com/heavenlybilly/vue-datatables-182/blob/HEAD/docs/api/remote.md)      | Запросы, ответы, адаптеры и обработка ошибок              |
| [Миграция](https://github.com/heavenlybilly/vue-datatables-182/blob/HEAD/docs/guides/migration.md)       | Переход с `1.x` на `2.0`                                  |
| [Публичный контракт](https://github.com/heavenlybilly/vue-datatables-182/blob/HEAD/docs/api/README.md)   | Совместимость и экспортируемые значения                   |
