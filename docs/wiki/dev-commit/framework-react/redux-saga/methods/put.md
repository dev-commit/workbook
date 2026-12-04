# put

## Информация

::: tip Определение

- **put** - вместо отправления действий (dispatch action) внутри функции-генератора, put возвращает объект с инструкциями для промежуточного слоя (middleware) - отправить действие

:::

- _Вызов Action, который поменяет State_

```js
import { put } from "redux-saga/effects";

yield put(setLoading(true));
```
