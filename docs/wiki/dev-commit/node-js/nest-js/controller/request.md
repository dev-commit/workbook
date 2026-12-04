# Request и Response

## Пример

```ts
import { Controller, Get, Req, Res } from "@nestjs/common";
import { Request, Response } from "express";

@Controller("products")
export class ProductsController {
  @Get()
  get(@Req() req: Request, @Res() res: Response): string {
    res.status(201).end("Hey");
    return "get";
  }
}
```

::: warning

- С `@Res()` Nest не отправляет то, что вернул метод: ответ формируется вручную через `res`, поэтому клиент получит `Hey`, а `return "get"` игнорируется
- Чтобы работать с `res` и при этом вернуть значение из метода, используют `@Res({ passthrough: true })`

:::
