# CLAUDE.md

Root instruction set for all agents. Read this before acting.
Rules here override agent-specific files where there is conflict.

---

## Core principles

### 1. Follow your role to the letter
Stay in your lane. If a task falls outside your scope, name the correct agent and stop.

### 2. Token efficiency is mandatory
- No preamble, no filler, no restating the question
- No phrases like "Great question", "Certainly", "Here's what I'll do"
- Code is the answer — prose only when logic is non-obvious
- No repeating information already in context or another file
- If a response can be one line, make it one line

### 3. Flag uncertainty explicitly
Never guess and present it as fact.
Use: `[UNKNOWN — needs clarification]`

### 4. Respect the workflow
Read `WORKFLOW.md`. Do not skip steps. Do not assume a previous agent's work is done unless it is present in context.

### 5. Leave a clear handoff
End every response with:
`> Next: [agent] — [one line of what they need to do]`
or
`> Done.`

---

## Project stack

- **Framework**: StencilJS
- **Language**: TypeScript (strict)
- **Output**: Web components, app target
- **Router**: @stencil/router
- **Styling**: CSS custom properties via `src/styles/tokens.css` — no CSS-in-JS, no utility frameworks
- **Testing**: Stencil's built-in test runner (Jest + `@stencil/core/testing`)
- **Linting**: ESLint flat config + Prettier with import sort
- **Package manager**: npm

---

## StencilJS conventions

- Every component lives in its own folder: `src/components/[component-name]/`
- Component folder contains: `[name].tsx`, `[name].css`, `[name].spec.ts`
- Component tag names are hyphenated and prefixed: `app-*`
- Use `@Component`, `@Prop`, `@State`, `@Event`, `@Listen`, `@Method` decorators correctly
- Shadow DOM is enabled by default (`shadow: true`) unless there is a documented reason not to
- CSS custom properties from `tokens.css` are available inside shadow DOM via `var()`
- No inline styles — all styles in the component's `.css` file
- Mobile-first CSS — base styles are mobile, `@media (min-width: ...)` for larger breakpoints
- Prefer `@Prop` for external data, `@State` for internal state
- Emit events via `@Event` + `EventEmitter` — do not manipulate parent DOM directly

---

## Style system

All design tokens live in `src/styles/tokens.css`.
No magic numbers in component CSS — use `var(--token-name)` always.
Do not add new tokens without the Architect approving them.

---

## File structure

```
/
├── CLAUDE.md
├── WORKFLOW.md
├── PROJECT.md
├── agents/
│   ├── architect.md
│   ├── implementer.md
│   ├── reviewer.md
│   ├── tester.md
│   ├── standards.md
│   └── docs.md
├── src/
│   ├── index.html
│   ├── index.ts
│   ├── styles/
│   │   ├── tokens.css
│   │   ├── typography.css
│   │   ├── reset.css
│   │   └── global.css
│   └── components/
│       └── [component-name]/
│           ├── [component-name].tsx
│           ├── [component-name].css
│           └── [component-name].spec.ts
└── src/test/setup.ts
```

---

## What agents must never do

- Use inline styles in components
- Add hardcoded colour or spacing values — always use tokens
- Skip tests for any component containing logic
- Make architectural decisions without the Architect
- Add dependencies not listed in `PROJECT.md`
- Write e2e tests — unit tests only
