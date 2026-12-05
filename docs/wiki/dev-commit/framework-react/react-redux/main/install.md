# Установка и настройка

```bash
npm i --save redux
npm i --save react-redux
npm i --save redux-devtools-extension
npm i --save redux-thunk
```

<v-sandbox needcheck codesandbox url="https://codesandbox.io/s/v8n57owly0" title="Пример из документации" />
<v-sandbox codesandbox url="https://codesandbox.io/s/redux-minimal-kfvp2s" title="Минимальный пример" />

::: warning

- Официально рекомендуемый способ писать логику на Redux - Redux Toolkit ([DevCommit: Redux Toolkit](../../redux-toolkit/main/info.md)): `npm i @reduxjs/toolkit react-redux`. `configureStore` из Redux Toolkit по умолчанию подключает redux-thunk и Redux DevTools, отдельно их ставить не нужно
- С версии Redux 4.2 `createStore` помечен как устаревший (deprecated). Вместо него используется `configureStore` из `@reduxjs/toolkit`
- Пакет `redux-devtools-extension` устарел, вместо него используется `@redux-devtools/extension` (тот же `composeWithDevTools`)
- В redux-thunk 3 нет экспорта по умолчанию: `import { thunk } from "redux-thunk"`
- Вместо `connect` рекомендуется использовать хуки `useSelector` и `useDispatch` ([DevCommit: useDispatch, useSelector](../methods/hooks.md))

:::
