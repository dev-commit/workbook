# Установка и настройка

```bash
npm i --save redux
```

::: warning

- Официально рекомендуемый способ писать логику на Redux - Redux Toolkit ([DevCommit: Redux Toolkit](../../redux-toolkit/main/info.md)): `npm i @reduxjs/toolkit react-redux`
- С версии Redux 4.2 `createStore` помечен как устаревший (deprecated). Вместо него используется `configureStore` из `@reduxjs/toolkit`. Чтобы использовать `createStore` без пометки, есть алиас `legacy_createStore`

:::
