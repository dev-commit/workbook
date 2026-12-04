# Структура

## Пример

::: code-group

```ts [starter.service.ts]
import { Injectable } from "@nestjs/common";

@Injectable()
export class StarterService {
  getData() {
    return [1, 2, 3, 4];
  }
}
```

```ts [starter.controller.ts]
import { Controller, Get } from "@nestjs/common";
import { StarterService } from "./starter.service";

@Controller("starter")
export class StarterController {
  // Реализация Dependency Injection для использования сервиса в классе
  constructor(private readonly starterService: StarterService) {}

  @Get()
  get() {
    return this.starterService.getData();
  }
}
```

```ts [starter.module.ts]
import { Module } from "@nestjs/common";
import { StarterService } from "./starter.service";
import { StarterController } from "./starter.controller";

@Module({
  imports: [],
  controllers: [StarterController],
  providers: [StarterService],
})
export class StarterModule {}
```

:::
