# create()

## Варианты

### Один файл store.ts

```ts
// src/store/store.ts
import { create } from "zustand";

export interface IStore {
  name: string;
  setName: (name: string) => void;
}

const useStore = create<IStore>((set, get) => ({
  name: "",
  setName: (name: string) => {
    set({
      name,
    });
  },
}));

export default useStore;
```

### Файл для каждого элемента

- Основная директория: _./src/store_
- Все функции типа _createUser()_ хранятся в директории _./store/elements_

::: code-group

```ts [store.ts]
import { create } from "zustand";

import { IStoreUser, createUser } from "./elements/user";

export interface IStore extends IStoreUser {}

const useStore = create<IStore>((set, get) => {
  return {
    ...createUser(set, get),
  };
});

export default useStore;
```

```ts [elements/user.ts]
import type { TStoreGet, TStoreSet } from "../types";

export interface IStoreUser {
  name: string;
  setName: (name: string) => void;
}

export const createUser = (set: TStoreSet, get: TStoreGet): IStoreUser => {
  return {
    name: "",
    setName: (name: string) => {
      set({
        name,
      });
    },
  };
};
```

```ts [types.ts]
import type { StoreApi } from "zustand";
import type { IStore } from "./store";

// Типы set и get берутся из zustand - не нужно вручную повторять сигнатуру setState
export type TStoreGet = StoreApi<IStore>["getState"];
export type TStoreSet = StoreApi<IStore>["setState"];
```

:::

- `TStoreGet` и `TStoreSet` - типы `get` и `set` из `StoreApi` zustand, поэтому совпадают с тем, что передаёт `create`
- Официальный вариант того же подхода - Slices pattern: тип функции модуля задаётся через `StateCreator<IStore, [], [], IStoreUser>`, и файл `types.ts` не нужен
