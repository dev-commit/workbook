# .eslintrc.js

## Правила

```js
module.exports = {
  // ...
  rules: {
    quotes: ["error", "single"],
  },
};
```

## Параметры

### `quotes` - кавычки

```js
'quotes': ['error', 'single'], // Одинарные
'quotes': ['error', 'double'], // Двойные
```

### `semi` - использование “;”

```js
'semi': ['error', 'always'], // Всегда
```

### `indent` - отступы

```js
'indent': ['error', 2], // Использование 2 пробелов для отступов
```

### `no-multi-spaces` - удаление лишних пробелов

```js
'no-multi-spaces': ['error']
```
