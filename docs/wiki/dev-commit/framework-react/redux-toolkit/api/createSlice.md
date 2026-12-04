# createSlice()

## Информация

::: info

- https://redux-toolkit.js.org/api/createSlice - createSlice

:::

::: danger

**`createSlice({})`** - автоматически генерирует _"Action Creators"_ и _"Action Types"_, соответствующие _reducers_ и _state_. Внутри он использует `createAction` и `createReducer`, и библиотеку _Immer_ для написания «mutating» неизменяемых обновлений

> - `name` - название slice
> - `initialState` - начальное состояние
> - `reducers` - объект функций-reducer

:::

## Изменение state

- Для RTK не работает обновление _state_ через присвоение нового объекта
- RTK использует Immer в реализации createReducer и как следствие в createSlice, что позволяет писать более простую логику обновления неизменяемых данных с помощью синтаксиса «мутации»
- createReducer входит в createSlice, поэтому логика аналогичная

::: info

- https://redux-toolkit.js.org/usage/immer-reducers - Раздел в документации по RTK
- https://immerjs.github.io/immer/ - Документация по Immer

:::

## Пример

::: code-group

```js{14-20} [store/slices.js]
import { createSlice } from "@reduxjs/toolkit";

export const counterSlice = createSlice({
  name: "counter",
  initialState: {
    value: 0,
  },
  reducers: {
    // Работает: оптимальный вариант
    changeValue1: (state) => {
      state.value = 1;
    },

    // Не работает: присвоение переменной state не меняет состояние (и в Redux тоже).
    // Нужно изменить поля state или вернуть новый объект через return
    changeValue2: (state) => {
      state = {
        ...state,
        value: 2,
      };
    },

    // Работает
    changeValue3: (state) => {
      return {
        ...state,
        value: 3,
      };
    },
  },
});

export const { changeValue1, changeValue2, changeValue3 } =
  counterSlice.actions;
```

```jsx [App.jsx]
import { useAppDispatch, useAppSelector } from "../../app/hooks";

import { changeValue1, changeValue2, changeValue3 } from "./store/slices";

const App = () => {
  // playground - ключ, под которым редьюсер слайса подключён в store (configureStore)
  const state = useAppSelector((state) => state.playground);
  const dispatch = useAppDispatch();

  return (
    <div>
      <button onClick={() => dispatch(changeValue1())}>changeValue1</button>
      <button onClick={() => dispatch(changeValue2())}>changeValue2</button>
      <button onClick={() => dispatch(changeValue3())}>changeValue3</button>
      {state.value}
    </div>
  );
};
```

:::
