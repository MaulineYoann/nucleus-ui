# @nucleus-ui/react

Accessible headless React components, composable and type-safe. No styles imposed.

> Alpha: APIs may change before 1.0.

```tsx
import { Button, Input } from '@nucleus-ui/react'

export function Example() {
  return (
    <form>
      <label htmlFor="email">Email</label>
      <Input id="email" name="email" type="email" required />
      <Button type="submit">Save</Button>
    </form>
  )
}
```

React 18.3+ and React 19 are supported as peer dependencies. ESM only. MIT license.
