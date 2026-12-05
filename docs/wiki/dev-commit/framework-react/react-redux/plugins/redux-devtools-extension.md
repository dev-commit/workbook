# @redux-devtools/extension

## Информация

::: info

- https://github.com/reduxjs/redux-devtools/tree/main/extension - @redux-devtools/extension
- https://chromewebstore.google.com/detail/redux-devtools/lmhkpmbekcpmknklioeibfkpmmfibljd - Redux DevTools в Интернет-магазине Chrome

:::

- Пакет подключает store к браузерному расширению Redux DevTools: в нём видны все action, состояние после каждого action и разница между состояниями, можно «путешествовать во времени»
- Нужны оба: расширение в браузере и пакет в проекте. Если расширение не установлено, `composeWithDevTools` работает как обычный `compose`, и приложение не падает
- Заменяет устаревший пакет `redux-devtools-extension`, API тот же

```bash
npm i @redux-devtools/extension
```

## Пример

```js
// redux/store.js
import { createStore, applyMiddleware } from "redux";
import { composeWithDevTools } from "@redux-devtools/extension";
import { thunk } from "redux-thunk";
import rootReducer from "./reducers";

// composeWithDevTools оборачивает middleware и подключает расширение
export default createStore(
  rootReducer,
  composeWithDevTools(applyMiddleware(thunk)),
);
```
