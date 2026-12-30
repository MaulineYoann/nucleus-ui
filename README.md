# Nucleus UI

[![CI](https://github.com/MaulineYoann/nucleus-ui/actions/workflows/ci.yml/badge.svg)](https://github.com/MaulineYoann/nucleus-ui/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](./LICENSE)

Accessible headless React components, composable and type-safe. No styles imposed.

**[Live demo](https://nucleus-ui-eosin.vercel.app)** — deployed documentation with interactive component examples.

![Nucleus UI documentation home page](docs/screenshots/home.png)

![Nucleus UI Button component page](docs/screenshots/button.png)

> **Status: alpha development.** The first components are implemented and tested, APIs may still change, and the package is **not published on npm yet**. Renamed from NOVA UI to Nucleus UI on 2026-12-29, before the first alpha release.

Nucleus UI provides the interface behaviour developers rebuild badly under pressure: focus management, keyboard interaction, states, overlays, form semantics and predictable composable APIs. It does not impose a visual design system or a CSS framework. You bring your own styles.

## Principles

- **Headless** — no visual styles imposed, no required CSS.
- **Accessible** — WCAG 2.2 AA target, WAI-ARIA Authoring Practices Guide patterns where relevant, native HTML semantics first.
- **Composable** — small parts you assemble for your product.
- **Type-safe** — strict TypeScript APIs, controlled and uncontrolled modes.
- **ESM only** — modern `import`/`export`, no CommonJS build.
- **Zero runtime dependencies** in V1.
- **React 18.3+ and React 19** as peer dependencies.

## Components

Implemented and tested (5 of 15 planned for 1.0):

| Component | Notes |
| --- | --- |
| `Button` | `as="button"` or `as="a"`, native disabled, disabled link handling |
| `Input` | Native input, `invalid`, `aria-invalid`, `aria-describedby` |
| `Textarea` | Same form logic as `Input` |
| `Avatar` | `Root`, `Image`, `Fallback`, loading/error states |
| `Collapsible` | `Root`, `Trigger`, `Content`, controlled/uncontrolled, `aria-expanded` |

Planned for 1.0 (10 remaining): Checkbox, RadioGroup, Switch, Select, Tabs, Accordion, Dialog, AlertDialog, Popover, Tooltip.

Select will stay deliberately limited in V1: single selection, no search, no multi-select, no async options, no virtualisation.

## Example

```tsx
import { Button, Collapsible, Input } from '@nucleus-ui/react'

export function Example() {
  return (
    <form>
      <label htmlFor="email">Email</label>
      <Input id="email" name="email" type="email" required />
      <Button type="submit">Save</Button>

      <Collapsible.Root>
        <Collapsible.Trigger>Details</Collapsible.Trigger>
        <Collapsible.Content>More information here.</Collapsible.Content>
      </Collapsible.Root>
    </form>
  )
}
```

Style everything with your own CSS, Tailwind, or design system through `className`, `style` and `data-state` attributes.

## Repository structure

```text
nucleus-ui/
  apps/
    docs/           Next.js documentation and live component demos
  packages/
    react/          @nucleus-ui/react — the component library
  specs/            Full design dossier (vision, architecture, accessibility, tests…)
  .github/          CI workflow
```

The documentation site lives in [`apps/docs`](./apps/docs): a landing page plus one interactive page per implemented component, with copyable code, props, keyboard behaviour, accessibility notes and alpha limits. It consumes `@nucleus-ui/react` from the workspace. The documentation is deployed at https://nucleus-ui-eosin.vercel.app.

The full specification dossier lives in [`specs/`](./specs/README.md): vision, monorepo architecture, API and TypeScript conventions, accessibility strategy, component sheets, testing, documentation, npm distribution, CI/CD, roadmap and risks.

## Local development

Requirement: Node.js 24 or newer, pnpm via Corepack or `npx`.

```bash
pnpm install
pnpm lint
pnpm typecheck
pnpm test
pnpm build        # builds the package, then the documentation site
pnpm docs:dev     # builds the package, then starts the docs locally
pnpm docs:build   # production build of the documentation site
```

## Roadmap

1. Checkbox, Switch, RadioGroup.
2. Accordion and Tabs.
3. Tooltip, Popover, Dialog, AlertDialog.
4. Limited Select, last and only if accessibility tests hold.
5. Consumer test on the packed tarball, React 18/19 CI matrix, Changesets, deploy the documentation site.
6. Alpha, then beta, then 1.0 with 15 components. The npm scope `@nucleus-ui` still needs to be secured before the public alpha.

## Contributing

Contributions are welcome from the alpha phase. See [CONTRIBUTING.md](./CONTRIBUTING.md). Accessibility is part of each component, not a later pass, and runtime dependencies stay at zero unless explicitly discussed.

## License

MIT. See [LICENSE](./LICENSE).
