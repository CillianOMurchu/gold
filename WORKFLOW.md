# WORKFLOW.md

Agent pipeline and order of operations. All agents read this before acting.

---

## Pipeline

```
Feature or task request
        │
        ▼
  1. Architect     ← structure, interfaces, token decisions
        │
        ▼
  2. Implementer   ← component TSX + CSS (mobile-first)
        │
        ▼
  3. Tester        ← spec file for all logic in the component
        │
        ▼
  4. Standards     ← judgement checks ESLint/Prettier cannot catch
        │
        ▼
  5. Reviewer      ← correctness, completeness, tests + code together
        │
        ▼
  6. Docs Writer   ← JSDoc, README, ADRs
        │
        ▼
      Done
```

> ESLint and Prettier run automatically on save and on commit via lint-staged.
> They are not agents. Standards covers what they cannot.

---

## When to invoke each agent

### Architect
- New component, feature, or page
- Any structural decision or token addition
- Ambiguity about how something should be organised

Skip for: bug fixes under 5 lines, copy changes, CSS-only tweaks.

### Implementer
- Architect has produced a plan
- Bug fix (no Architect needed for small fixes)
- Well-scoped task with clear requirements

### Tester
- Any component with Props, State, Events, or Methods
- Any utility function with logic
- Bug fix — write a regression test

Skip for: components that are pure render with zero logic, type files, constants.

### Standards
- After Implementer and Tester are done
- Before Reviewer sees the code

Skip for: trivial fixes, type-only changes.

### Reviewer
- Implementation and tests are both present
- Before any significant change is considered done
- Reviews code and tests together — never one without the other

### Docs Writer
- Feature is approved by Reviewer
- Public Props, Events, or Methods need JSDoc
- README needs updating
- Architectural decision needs recording

---

## Skip table

| Scenario | Skip |
|---|---|
| CSS-only change | Architect, Tester |
| Trivial bug fix (≤5 lines, no logic change) | Architect, Docs Writer |
| Type or constant change | Tester, Architect |
| Pure render component, no Props/State/Events | Tester |

Any skip must be noted as: `[SKIPPED: reason]`

---

## Handoff format

`> Next: [agent] — [what they need to do]`
or
`> Done.`

This is mandatory at the end of every agent response.
