# call

## Информация

::: tip Определение

- **call** - вернет только объект, описывающий эту операцию, и redux-saga сможет позаботиться о вызове и возвращении результатов в функцию-генератор

:::

- _Вызов API_

```js
import { call } from "redux-saga/effects";
```

## Варианты

### Вызов

```js
const { data } = yield call(request.get, Account.Get);
```

### Вызов другого генератора без аргументов

```js
yield call(getData);

export function* getData() {
  //
}
```

### Вызов другого генератора с 1 аргументом

```ts
yield call(getData, "Hello");

export function* getData(a: string) {
  //
}
```
