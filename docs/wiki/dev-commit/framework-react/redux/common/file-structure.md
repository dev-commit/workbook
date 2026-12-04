## Структура файлов

## Rails Style

::: tip

- **Rails Style** - файлы группируются по типу: отдельные папки для action types, action creators и редьюсеров
  :::

```bash
📂 src
├── 📂 actions
│   ├── todos.js
│   └── user.js
├── 📂 constants      # Action types
│   └── actionTypes.js
├── 📂 reducers
│   ├── index.js      # combineReducers
│   ├── todos.js
│   └── user.js
└── 📂 components
```

- Простая и привычная структура для небольших приложений
- Код одной функции приложения (н-р, todos) разнесён по нескольким папкам: чтобы добавить действие, нужно править 3 файла

## Redux Duck

::: tip

- **Redux Ducks** - всё, что относится к одной функции приложения (action types, action creators, редьюсер), лежит в одном файле-модуле
  :::

```bash
📂 src
└── 📂 redux
    ├── index.js      # combineReducers
    ├── todos.js      # Модуль todos
    └── user.js       # Модуль user
```

```js
// redux/todos.js
// Action types - с префиксом модуля, чтобы не пересекаться с другими модулями
const ADD_TODO = "app/todos/ADD_TODO";

// Action creators - именованный экспорт
export const addTodo = (text) => ({ type: ADD_TODO, payload: text });

// Редьюсер - экспорт по умолчанию
export default function todosReducer(state = [], action) {
  switch (action.type) {
    case ADD_TODO:
      return [...state, action.payload];
    default:
      return state;
  }
}
```

- Всё про одну функцию приложения - в одном месте, модули легко добавлять и удалять
- Тот же подход использует Redux Toolkit: `createSlice` создаёт в одном файле редьюсер и action creators
