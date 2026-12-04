# Доступ к значению Store из Saga

::: code-group

```js [sagas.js]
import { select } from "redux-saga/effects";
import { getTimerSelector } from "./selectors";
import { store } from "./store";

// Вариант 1: данные из селектора
export function* setCurrentStepAsync() {
  const isTimer = yield select(getTimerSelector);
}

// Вариант 2: данные напрямую из Store
export function* setCurrentStepAsync() {
  const isTimer = store.getState().playground.isTimer;
}
```

```js [selectors.js]
import { createSelector } from "reselect";

const getTimer = (state) => state.playground.isTimer;
export const getTimerSelector = createSelector(getTimer, (state) => state);
```

```js [store.js]
import { configureStore } from "@reduxjs/toolkit";
import createSagaMiddleware from "redux-saga";
import playgroundReducer from "./playgroundSlice";

const sagaMiddleware = createSagaMiddleware();

export const store = configureStore({
  reducer: {
    playground: playgroundReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({ thunk: false }).concat(sagaMiddleware),
});
```

:::
