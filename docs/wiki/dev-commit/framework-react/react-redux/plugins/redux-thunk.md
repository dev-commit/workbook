# redux-thunk

## Информация

- Добавление асинхронного кода в actions
- Если action creator возвращает функцию - она выполняется. Если возвращает простой объект - передается дальше
- В цепочке middleware есть доступный метод dispatch и getState
- redux-thunk позволяет генератору действия (action creator) отправлять функцию в дополнение к объекту, конвертируя таким образом генератор действия в преобразователь

## Установка

```bash
npm i --save redux-thunk
```

## Использование

::: warning

- В redux-thunk 3 нет экспорта по умолчанию: `import { thunk } from "redux-thunk"`
- `configureStore` из Redux Toolkit подключает redux-thunk по умолчанию, `createStore` помечен как устаревший (deprecated)

:::

### Базовый пример

::: code-group

```js [redux/store.js]
import { createStore, applyMiddleware } from "redux";
import thunk from "redux-thunk";
import rootReducer from "./reducers";

export default createStore(rootReducer, applyMiddleware(thunk));
```

```js [redux/actions.js]
import axios from "axios";
import {
  ASYNC_PENDING,
  ASYNC_SUCCESS,
  GET_REQUEST_TIMEOUT,
} from "./actionTypes";

// Может быть несколько dispatch
export const getAsyncData = () => (dispatch) => {
  // Синхронное действие
  dispatch({
    type: ASYNC_PENDING,
  });

  // Асинхронный запрос на сервер
  axios
    .get("https://yandex.ru/")
    .then((response) => {
      dispatch({
        type: ASYNC_SUCCESS,
        payload: response.data,
      });
    })
    .catch((error) => console.log(error));

  // Асинхронный setTimeout
  setTimeout(() => {
    dispatch({
      type: GET_REQUEST_TIMEOUT,
      payload: [1, 2, 3, 4, 5],
    });
  }, 5000);
};
```

:::

### Асинхронная функция

```js
export const getAsyncData = () => {
  return async (dispatch) => {
    const response = await fetch("");
    const json = await response.json();
    dispatch({
      type: "ASYNC_SUCCESS",
      payload: json,
    });
  };
};
```

## Варианты написания

<v-two :title="['Стрелочная функция', 'Обычная функция']">
<template #first>

```js
const getAsyncData = () => (dispatch) => {
  //
};
```

</template>
<template #last>

```js
const getAsyncData = function () {
  return function (dispatch) {
    //
  };
};
```

</template>
</v-two>
