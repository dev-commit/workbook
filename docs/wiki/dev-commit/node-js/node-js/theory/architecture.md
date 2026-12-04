# Структура Node.js

## Информация

- Node.js является Middleware между нашим кодом и ОС

## Общая структура

<img src="../@img/architecture/node-js-architecture.png" style="width: 550px" />

- _Node.js API_ - Core JavaScript API + дополнения
- _Node.js Bindings_ (Нативные биндинги) - соединяют JS-код и C/C++ код более низкого уровня

::: tip Определение

- **libuv** - приносит абстракцию над системным Демультиплексором. Т.к. в каждой системе свой Демультиплексор (Linux, Windows и т.д.)

:::
