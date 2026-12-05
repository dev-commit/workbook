# Provider

## Информация

::: tip Определение

- **Provider** - рутовый компонент для того чтобы прокидывать Store. Необходим для того чтобы не пробрасывать Store в каждый компонент самостоятельно. `Store` будет доступен в каждом дочернем компоненте `Provider` через функцию `connect` или хуки `useSelector` / `useDispatch`

:::

```js
import { Provider } from "react-redux";
```
