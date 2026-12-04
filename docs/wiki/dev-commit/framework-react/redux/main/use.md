# Redux

## Методы

```js
const store = createStore(reducerFunction); // Создание store
store.getState(); // Получить состояние store
store.subscribe(listener); // Подписка на изменение store
// Событие обновления состояния store
store.dispatch({
  type: "НазваниеСобытия",
  payload: "Данные",
});
```

::: warning

- `createStore` помечен как устаревший (deprecated), рекомендуется `configureStore` из Redux Toolkit

:::

## Пример использования

```js
// 1. STORE (создание store)
import { createStore } from "redux";
const store = createStore(changeStore);

// 2. REDUCER
function changeStore(state = [], action) {
  switch (action.type) {
    case "ADD_PRODUCT": {
      return [...state, action.payload];
    }
    default: {
      return state;
    }
  }
}

// 3. COMPONENT (подписка и получение состояния store)
store.subscribe(() => {
  console.log(store.getState());
});

// 4. COMPONENT (обновление состояния store)
store.dispatch({ type: "ADD_PRODUCT", payload: "Product1" });
store.dispatch({ type: "ADD_PRODUCT", payload: "Product2" });
```

**Данные, которые приходят в `action` в `changeStore`**

<!-- prettier-ignore -->
```js
{ type: "@@redux/INITn.9.1.1.y.1" }          // Всегда, когда redux инициализирован
{ type: "ADD_PRODUCT", payload: "Product1" } // Добавленный action
```
