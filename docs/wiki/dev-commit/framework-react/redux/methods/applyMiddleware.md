# Middleware

::: code-group

```js [src/redux/store.js]
import { createStore, applyMiddleware } from "redux";
import rootReducer from "./reducers";
import { ping } from "./middlewares/ping";

export default createStore(rootReducer, applyMiddleware(ping));
```

```js [src/redux/middlewares/ping.js]
export const ping = function ping(store) {
  return function (next) {
    return function (action) {
      console.log("Type: " + action.type); // => Type: ADD_VALUE
      console.log("Payload: " + action.payload.myValue); // => Payload: New Value
      return next(action);
    };
  };
};
```

:::

- `store` - упрощённый store: объект с методами `getState` и `dispatch`
- `next` - функция-обертка, которая позволяет продолжить выполнение цепочки
- `action` - действие, которое было вызвано (передано в `store.dispatch`)

::: warning

- `createStore` помечен как устаревший (deprecated). В `configureStore` из Redux Toolkit middleware передаются опцией `middleware`, а `applyMiddleware` вызывать не нужно

:::
