# Редирект

## Пример

```ts
import { Controller, Get, Redirect } from "@nestjs/common";

@Controller("products")
export class ProductsController {
  @Get()
  @Redirect("https://google.com/", 301) // 301 - StatusCode
  get() {
    return "get";
  }
}
```
