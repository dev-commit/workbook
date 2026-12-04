# Модули ES6

## Информация

::: info

- https://developer.mozilla.org/ru/docs/Web/JavaScript/Reference/Statements/import - import
- https://developer.mozilla.org/ru/docs/Web/JavaScript/Reference/Statements/export - export

:::

### Особенности

- Не блокируют парсинг html
- Выполняются отложенно
- Имеют свою область видимости
- Код модуля всегда выполняется в строгом режиме
- Для экспорта обязательно нужно имя (кроме `export default`)

## `import`

### Варианты

```js
// Импорт сущности, экспортированной по умолчанию
import MyClass from "./modules/lib";

// Импорт одной сущности
import { libFunction } from "./modules/lib";

// Импорт нескольких сущностей
import { libFunction, libConst } from "./modules/lib";

// Совмещение различных сущностей
import MyClass, { libFunction } from "./modules/lib";

// Задание псевдонима для импортируемой сущности
import { libConst as name } from "./modules/lib";

// Если не указывать файл, то import index.js из "ui"
import "./ui";

// Импорт модуля как объекта (импорт всего, что экспортирует модуль).
// Значениями свойств объекта будут экспортированные значения (obj.libConst)
import * as obj from "./modules/lib";

// Импорт всех данных (в "./modules/lib" нет "export"), запуск кода из модуля
import "./modules/lib";
```

## `export`

### Варианты

```js
// Экспорт сущности по умолчанию
export default MyClass;

// Экспорт одного значения
export const a = 22;

// Экспорт нескольких сущностей (const one, const two)
export { one, two };

// Задание псевдонима при экспорте сущностей
export { one as once, two as twice };

// Экспорт функции
export function libFunction() {
  console.log(libFunction);
}
```

### Экспорт компонента по умолчанию

```bash
./src/components/App/App.js
./src/components/App/index.js
./src/components/OtherComponent/OtherComponent.js
```

```js
// App
const App = () => {
  //
};

export default App;
```

```js
// index.js
// Вариант 1
export { default } from "./App";

// Вариант 2
import App from "./App";
export default App;
```

```js
// OtherComponent
// Не нужно указывать полный путь: ./src/components/App/App.js
import App from "../App";
```

### export default class

<v-two :title="['Именованный класс', 'Анонимный класс']">
<template #first>

```js
export default class User {
  constructor(name) {
    this.name = name;
  }
}

import User from "./modules/lib";
let user = new User("Jane"); // => User {name: "Jane"}
```

</template>
<template #last>

```js
export default class {
  constructor(name) {
    this.name = name;
  }
}

import User from "./modules/lib";
let user = new User("Jane"); // => _default {name: "Jane"}
```

</template>
</v-two>
