# @nucleus-ui/react

Accessible headless React components, composable and type-safe. No styles imposed.

> **Alpha development — not published on npm yet.** APIs may change before 1.0.

Nucleus UI handles behaviour, accessibility and form semantics. You bring your own styles: no CSS framework and no visual design system are imposed.

## Example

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

## Components

Available now: `Button`, `Input`, `Textarea`, `Avatar`, `Collapsible`.

Planned for 1.0: Checkbox, RadioGroup, Switch, Select, Tabs, Accordion, Dialog, AlertDialog, Popover, Tooltip.

## Principles

- Headless: no imposed styles, style through `className`, `style` and `data-state`.
- Accessible: WCAG 2.2 AA target, WAI-ARIA patterns where relevant, native semantics first.
- Composable, controlled and uncontrolled APIs.
- Strict TypeScript, ESM only, zero runtime dependencies.
- React 18.3+ and React 19 supported as peer dependencies.

## License

MIT.
