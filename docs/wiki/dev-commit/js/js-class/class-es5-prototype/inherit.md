# Наследование классов

## Пример наследования

### 1. Задание классов и прототипов

```js
function User() {
  this.userName = "userName";
}
User.prototype.userFunc = function () {
  console.log("userFunc");
};
User.prototype.userProp = "userProp";

function Admin() {
  this.adminName = "adminName";
}
```

### 2.1 Наследование. В прототип Admin добавили всё из прототипа User

```js
Admin.prototype = Object.create(User.prototype);
const admin = new Admin();
```

### 2.2 Наследование. Без замены прототипа Admin (результат аналогичен)

```js
// Admin.prototype не заменяется, а наследует от User.prototype: constructor сохраняется
Object.setPrototypeOf(Admin.prototype, User.prototype);
const admin = new Admin();
```

### 3. Добавление методов к Admin.prototype (при необходимости)

```js
// Добавлять после Admin.prototype = Object.create(User.prototype), чтобы не перетерло
Admin.prototype.adminFunc = function () {
  console.log("adminFunc");
};
```

### 4. Переопределение метода родителя (при необходимости)

```js
Admin.prototype.userFunc = function () {
  console.log("not userFunc");
};
```

### 5. Вызов метода родителя внутри своего (при необходимости)

- Если вызвать просто User.prototype.userFunc(), то в качестве this функция userFunc получит User.prototype, а это неверно, нужен текущий объект

```js
Admin.prototype.adminUserFunc = function () {
  // Вызвать метод родителя, передав ему текущие аргументы.
  User.prototype.userFunc.apply(this, arguments);
};
```

### 6. Обращение к методам и свойствам

```js
admin.userFunc(); // => console.log('userFunc')
admin.userProp; // => 'userProp'
```

## Вызов конструктора родителя

```js
function Animal(name) {
  this.name = name;
  this.speed = 0;
}
function Rabbit(name) {
  Animal.apply(this, arguments);
}
```
