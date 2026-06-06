# PROJECT.md

Project-specific context. Overrides `CLAUDE.md` defaults where values conflict.

---

## Project name
stencil-app

## Description
A StencilJS web component app. Core focus is establishing a solid foundation:
agent workflow, style system, linting, and reusable layout components.
Project goal TBD — foundation first.

## Status
- [x] Planning
- [ ] In progress
- [ ] In review
- [ ] Complete

---

## Tech stack

| Setting | Value |
|---|---|
| Framework | StencilJS |
| Language | TypeScript (strict) |
| Router | @stencil/router |
| Styling | CSS custom properties (tokens.css) |
| Fonts | Playfair Display (headings), DM Sans (body) — Google Fonts |
| Test runner | Jest via @stencil/core/testing |
| Linting | ESLint flat config + Prettier |
| Commit hooks | Husky + lint-staged |
| Package manager | npm |
| Node version | 20 LTS |

---

## Design system

**Color scheme**: Dark charcoal + warm gold

| Token | Value | Usage |
|---|---|---|
| --color-base | #1C1C1E | App background |
| --color-surface | #2A2A2D | Cards, nav, footer |
| --color-border | #3A3A3D | Dividers, outlines |
| --color-gold | #C9A84C | Primary accent |
| --color-gold-light | #E2C47A | Hover, highlight |
| --color-text | #F2F0EB | Primary text |
| --color-text-muted | #9A9A8E | Secondary text |

**Fonts**: Playfair Display (headings) + DM Sans (body)
**Approach**: Mobile-first. Base styles are mobile. `@media (min-width: 768px)` for tablet. `@media (min-width: 1200px)` for desktop.

---

## Components — Phase 1

- `app-root` — shell, router outlet
- `app-navbar` — logo + hamburger (mobile), full nav (desktop)
- `app-menu` — mobile slide-in menu, toggled by navbar
- `app-footer` — links, copyright

---

## Architectural decisions

- `[2024-01-01] Shadow DOM enabled on all components — encapsulation, no style leakage`
- `[2024-01-01] CSS tokens injected globally via index.html — available to all shadow roots via var()`
- `[2024-01-01] @stencil/router for routing — avoids adding a separate framework`
- `[2024-01-01] Google Fonts loaded in index.html — available globally, not per component`

---

## Out of scope

- e2e testing
- SSR
- Framework-specific wrappers (React/Vue/Angular output targets) — for now

---

## Agent notes

**Architect**: All new token additions must be recorded here under Design system before Implementer uses them.

**Implementer**: Mobile-first always. No magic numbers. No inline styles. Shadow DOM on every component.

**Tester**: Use `newSpecPage` from `@stencil/core/testing`. Test Props, State changes, and Event emissions. Do not test visual output.

**Standards**: Pay close attention to shadow DOM usage — direct DOM queries on shadow roots are a common mistake.

**Reviewer**: Check that CSS uses only tokens. Check that components do not reach outside their shadow root.

**Docs Writer**: Document all `@Prop`, `@Event`, and `@Method` decorators with JSDoc.
