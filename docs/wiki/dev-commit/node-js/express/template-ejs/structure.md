# Структура

```bash
├── index.js
├── 📂 public
│   └── styles.css
└── 📂 views
    ├── news.ejs
    └── 📂 blocks
        └── header.ejs
```

## Пример

- В "blocks/header" обычный html-код

::: code-group

```js [index.js]
const express = require("express");
const app = express();
app.use("/public", express.static("public"));

// Указание шаблонизатора
app.set("view engine", "ejs");

app.get("/news", (req, res) => {
  // Берем шаблон "news.ejs" из "views".
  // Передаем объект с ключами: "value" и "arr"
  res.render("news", {
    value: "Value",
    arr: [1, 2, 3, 4],
  });
});

app.listen(3000);
```

<!-- prettier-ignore -->
```html [views/news.ejs]
<%- include('blocks/header'); %>

<%= value %>

<ul>
  <% arr.map(item => { %>
    <li><%= item %></li>
  <% }); %>
</ul>
```

:::
