# Назначение обработчиков событий

## Приоритетность событий

**1. Атрибут HTML + DOM-свойство + addEventListener**

- DOM-свойство перебьёт Атрибут HTML
- _Выведет_: DOM-свойство и addEventListener

**2. Атрибут HTML + addEventListener**

- _Выведет_: Атрибут HTML и addEventListener

## 1. `addEventListener` и `removeEventListener`

- Если функцию не сохранить где-либо, а просто передать в addEventListener, то потом получить её обратно, чтобы снять обработчик, будет невозможно
- Нет метода, который позволяет считать обработчики событий, назначенные через addEventListener

::: danger

**`element.addEventListener(type, listener[, options | useCapture])`** - добавление нескольких обработчиков на одно событие одного элемента

> - `type*` - имя события, например click
> - `listener*` - ссылка на функцию-обработчик или объект, содержащий метод handleEvent
> - `options` - объект options, который определяет характеристики объекта, прослушивающего событие:
>   - `capture (bool)` - фаза, на которой должен сработать обработчик. Указывает, что события этого типа будут отправлены зарегистрированному слушателю listener перед отправкой на EventTarget, расположенный ниже в дереве DOM
>   - `once (bool)` - указывает, что слушатель должен быть вызван не более одного раза после добавления. Если true, слушатель (обработчик) автоматически удаляется при вызове
>   - `passive (bool)` - true указывает, что слушатель никогда не вызовет preventDefault(). Если все же вызов будет произведен, браузер должен игнорировать его и генерировать консольное предупреждение
>   - `mozSystemGroup (bool)` - (не стандартизировано) указывает, что слушатель должен быть добавлен в системную группу. Доступно только в коде, запущенном в XBL или в расширении Chrome
> - `useCapture (bool)` - вместо `options`. Если равно true, useCapture указывает, что пользователь желает начать захват. После инициализации захвата все события указанного типа будут отправлены в зарегистрированный listener перед отправкой в какой-либо EventTarget под ним в дереве DOM. События, восходящие вверх по дереву, не будут вызывать слушателей, которым назначено использовать захват. Значение useCapture по умолчанию равно false
> - `wantsUntrusted (bool)` - (только Firefox, 4-й аргумент после `useCapture`) - если равно true, слушатель будет получать сгенерированные события, посланные со страницы (по умолчанию равно false для chrome и true для обычных веб-страниц). В основном полезен для использования в дополнениях и самом браузере
> - _return_ - undefined

:::

::: danger

**`element.removeEventListener(type, listener[, options])`** - удаление обработчика события

:::

```html
<button id="element">Action</button>
```

```js
function action() {
  console.log(1);
}
const element = document.querySelector("#element");
element.addEventListener("click", action);
element.removeEventListener("click", action);
```

```js
// Для удаления нужно передать именно ту функцию-обработчик, которая была назначена.
// Так removeEventListener не сработает.
// В removeEventListener передана не та же функция, а другая, с одинаковым кодом
element.addEventListener("click", function () {
  console.log("ok");
});
element.removeEventListener("click", function () {
  console.log("ok");
});
```

```js
// Добавление нескольких обработчиков на одно событие
element.onclick = () => console.log("Привет из onclick");
element.addEventListener("click", () => console.log("Привет"));
element.addEventListener("click", () => console.log("Привет Мир"));
```

### Передача аргументов в addEventListener

```js
// bind
const elementId = 77;
const listener = (id) => {
  console.log(id);
};
element.addEventListener("click", listener.bind(null, elementId));
```

```js
// Замыкание в функции
const elementId = 77;
const listener = (id) => {
  return function () {
    console.log(id);
  };
};
element.addEventListener("click", listener(elementId));
```

```js
// Анонимная самовызывающаяся функция
const elementId = 77;
element.addEventListener(
  "click",
  (function (id) {
    return function () {
      console.log(id);
    };
  })(elementId),
);
```

### Обработчики некоторых событий можно назначать только через addEventListener

- `transitionend`
- `DOMContentLoaded`

```js
element.ontransitionend = function () {
  console.log("DOM property"); // Не сработает
};

element.addEventListener("transitionend", function () {
  console.log("addEventListener"); // Сработает по окончании анимации
});
```

- Когда мы устанавливаем обработчик событий на объект `document`, мы всегда должны использовать метод `addEventListener`, а не _`document.on<событие>`_, т.к. в случае последнего могут возникать конфликты: новые обработчики будут перезаписывать уже существующие

## Объект-обработчик: handleEvent в addEventListener

- В addEventListener можно назначать обработчиком не только функцию, но и объект с методом handleEvent
- Если addEventListener получает объект в качестве обработчика, он вызывает `object.handleEvent(event)`, когда происходит событие

```js
// Использование объекта
element.addEventListener("click", {
  handleEvent(event) {
    //
  },
});
```

```js
// Использование класса
class Listener {
  handleEvent(event) {
    //
  }
}

const listener = new Listener();
element.addEventListener("click", listener);
```

## 2. Атрибут HTML

<!-- prettier-ignore -->
```html
<button onclick="console.log('action')">Action</button>
<button onclick="console.log(&quot;action&quot;)">Использование двойных кавычек</button>
<button onclick="console.log(this.innerHTML)">Вывести содержимое</button>
<button onclick="action()">Action</button>
```

- При создании обработчика браузером из атрибута, он автоматически создаёт функцию с телом из значения атрибута: action(). Разметка генерирует такое свойство:

```js
button.onclick = function () {
  action(); // Содержимое атрибута
};
```

## 3. DOM-свойство

- Если обработчик задан через атрибут, то браузер читает HTML-разметку, создаёт новую функцию из содержимого атрибута и записывает в свойство _onclick_
- Обработчик хранится именно в _DOM-свойстве_, а атрибут – лишь один из способов его инициализации
- Так как _DOM-свойство_ _onclick_, в итоге, одно, то назначить более одного обработчика так нельзя
- DOM-свойства чувствительны к регистру, поэтому необходимо использовать _elem.onclick_ вместо _elem.ONCLICK_

```html
<button id="element">Action</button>
```

```js
// Назначение новой функции
element.onclick = function () {
  console.log(1);
};
```

```js
// Назначение существующей функции
element.onclick = action;

function action() {
  console.log(1);
}
```

```js
// Удаление обработчика
element.onclick = null;
```

### Особенности

```js
// При нажатии на body будут ошибки,
// атрибуты всегда строки, и функция станет строкой
document.body.setAttribute("onclick", function () {
  console.log(1);
});
```

```js
element.onclick = function () {
  console.log(1);
};
// Заменит предыдущий обработчик
element.onclick = function () {
  console.log(2);
};
```
