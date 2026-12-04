# createStore

## Информация

::: danger

**`createStore(reducer*, preloadedState, enhancer)`** - создание store

> - `reducer` - функция-обработчик изменений (редьюсер)
> - `preloadedState` - начальное состояние
> - `enhancer` - расширение store, н-р `applyMiddleware(...)` с middleware, которые получают action и передают его дальше

:::

```js
import { createStore } from "redux";
import rootReducer from "./reducers";

export const store = createStore(rootReducer);
```

::: info

- https://github.com/reduxjs/redux/blob/master/src/createStore.ts - Реализация createStore из redux

:::

::: warning

- `createStore` помечен как устаревший (deprecated), рекомендуется `configureStore` из Redux Toolkit. Без пометки доступен алиас `legacy_createStore`

:::

## Упрощённая реализация

- `state` - свойство, от изменения которого зависит состояние других объектов
- `action` - объект с полями _type_ и _payload_
- `subscribers` - список зависящих от _state_ объектов
- `subscribe` - подписка на изменения _state_
- `getState` - геттер для получения _state_
- `dispatch` - изменение _state_
- `reducer` - функция, которая будет использоваться для изменения _state_ при вызове _dispatch_

### createStore()

```js
const createStore = (reducer, initialState) => {
  let state = reducer(initialState, { type: "@@redux/INIT" });
  let subscribers = [];

  return {
    subscribe(subscriber) {
      // Добавление нового подписчика в список
      subscribers.push(subscriber);
      // Возвращает функцию для удаления подписчика
      return () => {
        subscribers = subscribers.filter((el) => el !== subscriber);
      };
    },
    getState() {
      return state;
    },
    dispatch(action) {
      // Передается предыдущее состояние и action. Возвращается новое состояние
      state = reducer(state, action);
      // Уведомление подписчиков об изменении состояния
      subscribers.forEach((el) => el());
    },
  };
};
```

### Пример использования

```js
const counterReducer = (state = 0, action) => {
  switch (action.type) {
    case "INCREMENT":
      return state + 1;
    case "DECREMENT":
      return state - 1;
    default:
      return state;
  }
};

// Создание store
const store = createStore(counterReducer, 0);

// Создание подписчика
const subscriber = () => {
  console.log("Current state:", store.getState());
};

// Подписка на изменение состояния
const unsubscribe = store.subscribe(subscriber);

// Изменение state
store.dispatch({ type: "INCREMENT" }); // => 1
store.dispatch({ type: "DECREMENT" }); // => 0

// Удаление подписчика
unsubscribe();

// No output - подписчик уже удален
store.dispatch({ type: "INCREMENT" });
```
