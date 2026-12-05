# React-Redux

## Установка

```bash
npm i redux react-redux redux-thunk @redux-devtools/extension
```

- Версии: react-redux 9, redux 5, redux-thunk 3, React 18+

::: warning

- Пакет `redux-devtools-extension` устарел, вместо него - `@redux-devtools/extension`
  :::

## Пример

### 1. PROVIDER

```jsx
// index.js
import { createRoot } from "react-dom/client";
import { Provider } from "react-redux";

import store from "./redux/store";
import App from "./App";

createRoot(document.getElementById("root")).render(
  <Provider store={store}>
    <App />
  </Provider>,
);
```

### 2. STORE

```js
// redux/store.js
import { createStore, applyMiddleware } from "redux";
import { composeWithDevTools } from "@redux-devtools/extension";
import { thunk } from "redux-thunk";
import rootReducer from "./reducers";

export default createStore(
  rootReducer,
  composeWithDevTools(applyMiddleware(thunk)),
);
```

::: warning

- В redux 5 `createStore` работает, но помечен как устаревший (deprecated) - так Redux рекомендует Redux Toolkit. Без пометки тот же метод доступен как `legacy_createStore`
- В redux-thunk 3 нет экспорта по умолчанию: `import { thunk } from "redux-thunk"`
  :::

### 3. REDUCERS

::: code-group

```js [redux/reducers/index.js]
import { combineReducers } from "redux";
import reducerStarter from "./reducer-starter";

export default combineReducers({
  reducerStarter,
});
```

```js [redux/reducers/reducer-starter.js]
import { NAME } from "../actionTypes";

const initialState = {
  name: "",
};

const reducerStarter = (state = initialState, action) => {
  switch (action.type) {
    case NAME:
      return {
        ...state,
        name: action.payload,
      };
    default:
      return state;
  }
};

export default reducerStarter;
```

:::

### 4. ACTIONS (ACTIONS CREATOR)

```js
// redux/actions.js
import { NAME } from "./actionTypes";

// Возвращает объект
export const setName = (name) => ({
  type: NAME,
  payload: name,
});

// Возвращает функцию (redux-thunk) - асинхронный action
export const setNameAsync = (name) => async (dispatch) => {
  const response = await fetch(`/api/user?name=${name}`);
  const user = await response.json();
  dispatch(setName(user.name));
};
```

### 5. COMPONENT

```jsx
// App.js
import { useDispatch, useSelector } from "react-redux";
import { setName, setNameAsync } from "./redux/actions";

const App = () => {
  const dispatch = useDispatch();
  const name = useSelector((state) => state.reducerStarter.name);

  return (
    <>
      <h1>{name}</h1>
      <button onClick={() => dispatch(setName("Jack"))}>Name Jack</button>
      <button onClick={() => dispatch(setNameAsync("Tony"))}>
        Name Tony (async)
      </button>
    </>
  );
};

export default App;
```

::: warning

- Хуки `useSelector` и `useDispatch` - рекомендуемый способ. `connect` поддерживается для совместимости (см. [connect](../methods/connect.md))
  :::

### 6. ACTION TYPES

```js
// redux/actionTypes.js
export const NAME = "NAME";
```
