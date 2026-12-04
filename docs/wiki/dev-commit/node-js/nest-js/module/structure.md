# Структура

## Структура

```bash
├── app.module.ts
└── 📂 starter
    └── starter.module.ts
```

## Пример

::: code-group

```ts [starter.module.ts]
import { Module } from "@nestjs/common";

@Module({
  imports: [],
  controllers: [],
  providers: [],
})
export class StarterModule {}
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
