# Middleware

## Информация

::: tip Определение

- **Middleware** (посредник, промежуточный слой) - функция, которая перехватывает action после `dispatch`, но до того, как он попадёт в _reducer_

:::

- Middleware получает action и может его залогировать, изменить, задержать или остановить, а затем передаёт дальше через `next(action)`. Несколько middleware соединяются в цепочку, и в конце цепочки в _reducer_ должен прийти обычный объект-action
- Подключаются через функцию `applyMiddleware(...)`, её результат передаётся в `createStore`. Применение: логирование, обработка ошибок, асинхронные действия (redux-thunk, redux-saga), кэширование

## Параметры

- `store` - объект с методами _getState_, _dispatch_ и т.д.
- `next` - функция, принимающая _action_ и вызывающая _reducer_
- `action` - передаваемый action с _type_ и _payload_

```js
const starterMiddleware = (store) => (next) => (action) => {
  // action           => { type: "NAME", payload: "Tony" }  - Action
  // store.getState() => { reducerStarter: { name: "" } }   - Prev State

  // Вызывается Reducer
  const nextState = next(action);

  // store.getState() => { reducerStarter: { name: "Tony" } }   - New State

  return nextState;
};
```

## Варианты записи

<v-two :title="['Стрелочная функция', 'Обычная функция']">
<template #first>

```js
const starterMiddleware = (store) => (next) => (action) => {
  //
  return next(action);
};
```

</template>
<template #last>

```js
const logger = (store) => {
  return function (next) {
    return function (action) {
      //
      return next(action);
    };
  };
};
```

</template>
</v-two>

## Примеры

### Middleware Logger

```js
const logger = (store) => {
  return function (next) {
    return function (action) {
      console.log("Action", action);
      console.log("Prev State", store.getState());

      const nextState = next(action);
      console.log("New State", store.getState());
      return nextState;
    };
  };
};
```

### Middleware Forbidden Words

```js
const forbiddenWords = (store) => {
  return function (next) {
    return function (action) {
      const forbidden = ["Jack"];

      if (action.type === NAME) {
        const found = forbidden.filter((w) => action.payload.includes(w));
        if (found.length) {
          return store.dispatch(setName("NoName"));
        }
      }

      return next(action);
    };
  };
};
```
