# Nucleus UI

Accessible headless React components, composable and type-safe. No styles imposed.

> Status: specification phase. Renamed from NOVA UI to Nucleus UI on 2026-12-29, before the first alpha release.

Nucleus UI is an open source React component library focused on behavior, accessibility, composition and TypeScript safety. It does not impose a visual design system or a CSS framework. You bring your own styles.

## Principles

- Headless: no visual styles imposed.
- Accessible: WCAG 2.2 AA target, WAI-ARIA APG patterns where relevant.
- Composable: small parts you assemble for your product.
- Type-safe: strict TypeScript APIs.
- ESM only.
- Zero runtime dependencies in V1.
- React 18 and React 19 support, tested in CI.

## Roadmap

The 1.0 target contains 15 components: Button, Input, Textarea, Checkbox, RadioGroup, Switch, Select, Tabs, Accordion, Collapsible, Dialog, AlertDialog, Popover, Tooltip and Avatar.

Releases will follow an alpha, beta, then 1.0 path. APIs may change during alpha.

## Specifications

The full design dossier is in [`specs/`](./specs/README.md): vision, architecture, component specifications, accessibility strategy, testing, documentation, npm distribution, CI/CD, roadmap and risks.

## License

MIT. See [LICENSE](./LICENSE).

## Contributing

Contributions are welcome from the alpha phase. See [CONTRIBUTING.md](./CONTRIBUTING.md).
