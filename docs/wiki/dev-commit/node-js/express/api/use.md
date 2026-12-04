# `use()`

## Информация

- Express Middleware

## Примеры

### Использование

```js
const express = require("express");
const app = express();

app.use((req, res, next) => {
  res.status(201).end("Hello");
});
```

### Доступ к req.body

```js
const app = express();
// app.use(express.json());

// req - Readable, res - Writable
app.post("path", parser, (req, res) => {
  // Может получить req.body, только если указали app.use(express.json()),
  // иначе будет undefined, т.к. это stream
  console.log(req.body);
});
```
