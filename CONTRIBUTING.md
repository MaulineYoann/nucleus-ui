# Contributing to Nucleus UI

Thanks for your interest in Nucleus UI. Contributions are welcome from the alpha phase.

## Before you start

- Read the specifications in [`specs/`](./specs/README.md), especially decisions, API conventions and accessibility.
- Open an issue before large changes, new components or API changes.
- Keep the library headless: no imposed visual styles, no required CSS framework.
- Keep runtime dependencies at zero unless a change is explicitly discussed and justified.

## Development principles

- Accessibility is part of the component, not a later pass.
- Prefer native HTML semantics before ARIA.
- Controlled and uncontrolled APIs must stay consistent.
- TypeScript strict, no unjustified `any`.
- Every behavior change needs tests: unit, interaction, keyboard and focus where relevant.
- Documentation examples may show styles, but those styles must not become required package CSS.

## Pull requests

- Keep pull requests focused.
- Explain the problem, the change and the accessibility impact.
- Add or update tests.
- Add a changeset when the change affects the public package.
- Update documentation when public behavior changes.

## Reporting accessibility issues

Please include the component, browser, assistive technology if relevant, keyboard steps to reproduce, expected behavior and actual behavior.
