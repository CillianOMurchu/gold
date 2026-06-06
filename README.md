# Stencil App

<p align="center">
  <img src="assets/covershot.png" alt="Stencil App preview" width="600" />
</p>

StencilJS web component app. Dark charcoal + warm gold design system.
Agent-driven development workflow with ESLint, Prettier, and Husky.

---

## Quick start

```bash
# 1. Install dependencies
npm install

# 2. Initialise Husky hooks
npm run prepare

# 3. Start dev server
npm start
```

Dev server runs at `http://localhost:3333`

---

## Scripts

| Script | Description |
|---|---|
| `npm start` | Dev server with hot reload |
| `npm run build` | Production build |
| `npm test` | Run unit tests |
| `npm run test:watch` | Run tests in watch mode |
| `npm run lint` | Lint all TypeScript files |
| `npm run lint:fix` | Lint and auto-fix |
| `npm run format` | Format all files with Prettier |
| `npm run typecheck` | TypeScript type check (no emit) |

---

## Project structure

```
src/
├── styles/
│   ├── tokens.css       ← design tokens (colors, spacing, typography)
│   ├── reset.css        ← minimal CSS reset
│   ├── typography.css   ← font imports and global type styles
│   └── global.css       ← imports all three
└── components/
    ├── app-root/        ← app shell + router
    ├── app-navbar/      ← top navigation bar
    ├── app-menu/        ← mobile slide-in menu
    └── app-footer/      ← site footer
```

---

## Agent workflow

See `WORKFLOW.md` for the full pipeline.
See `agents/` for individual agent instructions.
See `CLAUDE.md` for root rules that apply to all agents.

---

## Design tokens

All tokens are defined in `src/styles/tokens.css`.
Use `var(--token-name)` in all component CSS — never hardcode values.

Key tokens:

| Token | Value | Usage |
|---|---|---|
| `--color-base` | `#1C1C1E` | App background |
| `--color-surface` | `#2A2A2D` | Nav, cards, footer |
| `--color-gold` | `#C9A84C` | Primary accent |
| `--color-text` | `#F2F0EB` | Primary text |
| `--font-heading` | Playfair Display | Headings, logo |
| `--font-body` | DM Sans | Body, nav links |

---

## Components

### app-navbar

Top navigation bar. Hamburger + drawer on mobile, full nav on desktop (≥768px).

```html
<app-navbar></app-navbar>
```

| Event | Payload | Description |
|---|---|---|
| `menuToggled` | `boolean` | Fires when hamburger is pressed, with new open state |

---

### app-menu

Mobile slide-in drawer. Controlled component — does not manage its own open state.

```html
<app-menu is-open="true" links="[...]"></app-menu>
```

| Prop | Type | Default | Description |
|---|---|---|---|
| `isOpen` | `boolean` | `false` | Whether the drawer is visible |
| `links` | `NavLink[]` | `[]` | Navigation links to render |

| Event | Payload | Description |
|---|---|---|
| `menuClosed` | `void` | Fires when user closes the menu |

---

### app-footer

Site footer with nav links and copyright.

```html
<app-footer brand-name="Studio"></app-footer>
```

| Prop | Type | Default | Description |
|---|---|---|---|
| `brandName` | `string` | `'Studio'` | Name shown in logo and copyright |
