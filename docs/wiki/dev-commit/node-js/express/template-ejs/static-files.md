# Статичные файлы

## Информация

- Нужно явно указать ссылку на статичные файлы: css, img, doc и т.д., иначе эти файлы не будут загружаться
- Статичные файлы размещаются в директории _public_

```bash
├── index.js
├── 📂 public
│   └── styles.css
└── 📂 views
    └── about.ejs
```

## Примеры

### 1. Регистрация в index.js

```js
// index.js
const express = require("express");
const app = express();

app.use("/public", express.static("public"));
```

### 2. Задание стилей

```css
/* ./public/styles.css */
h1 {
  color: yellowgreen;
}
```

### 3. Добавление стилей на страницу

```html
<!-- ./views/about.ejs -->
<link rel="stylesheet" href="/public/styles.css" />

<h1>About</h1>
```
