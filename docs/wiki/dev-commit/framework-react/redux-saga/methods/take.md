# take

## Информация

- Ожидание Action: приостанавливает сагу, пока не будет отправлен подходящий Action
- Отличие от _put_: put отправляет Action, а take ждёт его

```js
import { take } from "redux-saga/effects";

yield take(setAccount);
```
