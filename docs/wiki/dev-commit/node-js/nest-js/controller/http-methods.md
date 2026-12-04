# HTTP-методы

## Информация

::: tip Определение

- **DTO** - Data Transfer Object

:::

## Методы

### GET

```ts
import { Controller, Get } from "@nestjs/common";

@Controller("products")
export class ProductsController {
  @Get()
  get() {
    return "get";
  }
}
```

### POST

```ts
// ./dto/create.dto.ts
export class CreateDto {
  readonly title: string;
  readonly price: number;
}
```

```ts
import { Controller, Post, Body } from "@nestjs/common";
import { CreateDto } from "./dto/create.dto";

@Controller("products")
export class ProductsController {
  @Post()
  // @Body() - получить некоторый параметр из тела запроса
  create(@Body() createDto: CreateDto): string {
    return createDto.title;
  }
}
```

```ts
import { HttpCode, HttpStatus, Header } from "@nestjs/common";

@Controller("products")
export class ProductsController {
  @Post()
  @HttpCode(HttpStatus.CREATED) // Кастомное указание HTTP-кода
  @Header("Cache-Control", "none") // Добавление заголовков
  create(@Body() createDto: CreateDto): string {
    return createDto.title;
  }
}
```

### PUT

```ts
// ./dto/update.dto.ts
export class UpdateDto {
  readonly title: string;
  readonly price: number;
}
```

```ts
import { Controller, Put, Body, Param } from "@nestjs/common";
import { UpdateDto } from "./dto/update.dto";

@Controller("products")
export class ProductsController {
  @Put(":id")
  update(@Body() updateDto: UpdateDto, @Param("id") id: string): string {
    return id;
  }
}
```

### DELETE

```ts
import { Controller, Delete, Param } from "@nestjs/common";

@Controller("products")
export class ProductsController {
  @Delete(":id")
  remove(@Param("id") id: string): string {
    return id;
  }
}
```
