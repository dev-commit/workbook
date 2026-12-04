# Структура

## Информация

::: tip Определение

- **1. Controller** - работает с запросами
- **2. Service** - реализует логику приложения
- **3. Module** - создание изолированных сущностей, не расширяя главный модуль

:::

```bash
├── main.ts
├── app.module.ts
└── 📂 starter
    ├── starter.controller.ts
    ├── starter.module.ts
    └── starter.service.ts
```

## Корневые файлы

::: code-group

```ts [main.ts]
import { NestFactory } from "@nestjs/core";
import { AppModule } from "./app.module";

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  await app.listen(3000);
}
bootstrap();
```

```ts [app.module.ts]
import { Module } from "@nestjs/common";
import { StarterModule } from "./starter/starter.module";

// Декоратор для класса AppModule
@Module({
  // Импорт других модулей
  imports: [StarterModule],
  // Массив контроллеров
  controllers: [],
  // Массив сервисов
  providers: [],
})
export class AppModule {}
```

:::

## Файлы компонента

::: code-group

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

```ts [starter.service.ts]
import { Injectable } from "@nestjs/common";

@Injectable()
export class StarterService {
  getData() {
    return [1, 2, 3, 4];
  }
}
```

:::
