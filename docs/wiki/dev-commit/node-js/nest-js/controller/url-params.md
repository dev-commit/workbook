# Динамические параметры в URL

## Информация

- `:id` - динамический параметр

## Использование

```ts
import { Controller, Get, Param } from "@nestjs/common";

@Controller("products")
export class ProductsController {
  @Get(":id")
  // Получение всего объекта с параметрами
  getOne(@Param() params) {
    return params;
  }
}
```

```ts
@Controller("products")
export class ProductsController {
  @Get(":id")
  // Получение только ID
  getOne(@Param("id") id: string): string {
    return id;
  }
}
```
