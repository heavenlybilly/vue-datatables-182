# Типизация записей

Для строгой типизации исходные компоненты импортируются под служебными именами,
а их псевдонимам назначаются типы `TypedDataTable<T>` и
`TypedDataTableColumn<T>`. Такие аннотации сохраняют подсказки параметров, слотов,
событий и методов в шаблонах `Vue`, включая редакторы JetBrains.

Компоненты не оборачиваются и не создаются повторно во время выполнения.

## Пример

```vue
<script setup lang="ts">
import { ref, useTemplateRef } from 'vue'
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
  balance: number
}

const DataTable: TypedDataTable<User> = BaseDataTable
const DataTableColumn: TypedDataTableColumn<User> = BaseDataTableColumn

const table = useTemplateRef<InstanceType<typeof DataTable>>('table')

const selectedNames = ref<string[]>([])
const users: User[] = [
  { id: 1, name: 'Анна', balance: 12500 },
  { id: 2, name: 'Борис', balance: 8400 },
]

function onSelection({ items }: SelectionChangePayload<User>) {
  selectedNames.value = items.map((item) => item.name)
}

function clear() {
  table.value?.clearSelection()
}
</script>

<template>
  <DataTable
    ref="table"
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
      field="balance"
      sortable
      text-align="right"
      title="Баланс"
    >
      <template #cell="{ item }">{{ item.balance.toFixed(2) }} ₽</template>
    </DataTableColumn>
  </DataTable>
  <p>Выбранные пользователи: {{ selectedNames.join(', ') }}</p>
  <button
    type="button"
    @click="clear"
  >
    Снять выбор
  </button>
</template>
```

Редактор получает тип `User` для `item` слота `cell`. Поэтому `item.balance`
известен как число, а обращение к отсутствующему полю является ошибкой типов.

## Где применяется тип записи

| Часть `API`        | Типизация                                  |
| ------------------ | ------------------------------------------ |
| `items`            | Массив записей `T`                         |
| Строковый `rowKey` | Строковый ключ типа `T`                    |
| Функция `rowKey`   | Принимает запись `T` и возвращает `RowKey` |
| `responseAdapter`  | Возвращает ответ с записями `T`            |
| `field` колонки    | Строковый ключ типа `T`                    |
| `value` колонки    | Принимает запись `T`                       |
| `cell.item`        | Запись `T`                                 |
| `rowClick`         | Поле `item` имеет тип `T`                  |
| `selectionChange`  | Поле `items` имеет тип `T[]`               |
| `requestSuccess`   | Ответ содержит записи `T`                  |

`sortField` остаётся произвольной строкой: серверное имя может отличаться от
поля записи. `key` колонки также не ограничен полями `T`; для действий допустим
`key="actions"`. Вычисляемое значение задаётся через `value`, а не через
несуществующий `field`.

## Ссылка на компонент и экспортируемые типы

`useTemplateRef<InstanceType<typeof DataTable>>('table')` связывает тип экземпляра
с атрибутом `ref="table"` и сохраняет методы `reload(): Promise<void>`
и `clearSelection(): void`.

Из корня экспортируются `TypedDataTable<T>`, `TypedDataTableColumn<T>`,
`DataTableProps<T>`, `DataTableEmits<T>` и `DataTableColumnSlots<T>`. Эти типы
предназначены для псевдонимов компонентов, обёрток приложения и обработчиков
событий.

## Ограничения

- Обычный импорт `DataTable` не выводит тип записи автоматически из `items`.
  Для строгой схемы нужны обе явные аннотации из примера.
- `Vue` не проверяет совпадение типа `T` у псевдонимов `DataTable` и вложенных
  `DataTableColumn`.
- Статическая типизация не проверяет фактический ответ сервера. Преобразование
  `unknown` и проверка структуры `JSON` выполняются в `responseAdapter`.
- Стабильные ключи, уникальность записей и допустимые значения проверяются
  во время выполнения независимо от `TypeScript`.
- Положительные и отрицательные примеры проверяются через `vue-tsc` в установленном
  архиве. Подсказки конкретной версии редактора проверяются отдельно вручную.

Подробности компонентов: [таблица](../api/data-table.md),
[колонки](../api/data-table-column.md).
