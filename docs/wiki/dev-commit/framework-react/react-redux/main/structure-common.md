# Общая структура

## Информация

::: info

- https://github.com/wix-incubator/react-dataflow-example/tree/master/src/store - Структура Store

:::

## Структура

- ./src/store.js

<v-two :title="['Одна директория', 'Отдельные директории']">
<template #first>

```bash
📂 src
├── 📂 store
│   ├── 📂 actions
│   │   └── index.js
│   ├── 📂 reducers
│   │   ├── index.js
│   │   └── reducer-starter.js
│   ├── 📂 constants
│   │   └── actionTypes.js
│   └── store.js
└── index.js
```

</template>
<template #last>

```bash
📂 src
├── 📂 actions
│   └── index.js
├── 📂 reducers
│   ├── index.js
│   └── reducer-starter.js
├── 📂 constants
│   └── actionTypes.js
├── 📂 store
│   └── store.js
└── index.js
```

</template>
</v-two>

## Схема

<img src="../@img/structure-common/react-redux-structure.png" style="width: 750px" />
