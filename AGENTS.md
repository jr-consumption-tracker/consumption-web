# AGENTS.md — Consumptions Web

All project instructions for AI tools (Claude Code, Continue, Codex, Cursor, ...). This file is the single
source of truth; tool-specific files only point here.

## Global rules (copied from `repos/CLAUDE.md` and `~/.claude/CLAUDE.md` if it exists, personal part only, without Notino rules; last synced 2026-12-04 — keep in sync manually)

`~/.claude/CLAUDE.md` did not exist at the last sync. Where a rule had a Notino/private branch, only the private
variant is kept. The "Test scope of this repo" section below takes precedence over the global test rules.

### Communication

- Always reply in English (answers, questions, summaries), even when I write in another language.
- Write all plans, specs, code, comments and commit messages in English.

### Workflow

- Before proposing a plan, discuss the task with me first: summarize your understanding, ask clarifying questions, and point out options or risks. Propose a plan only after I confirm the direction or ask for it.
- After I approve a plan, save it as a spec file BEFORE implementing:
  - location: `specs/` inside the repository
  - filename: `YYYY-MM-DD-<short-task-name>.md`
  - content: goal, scope, acceptance criteria, list of planned changes
- Rule files ([AGENTS.md](AGENTS.md), [CLAUDE.md](CLAUDE.md), `ai/`, `.claude/`) are tracked in the repository on purpose and may be edited there.

### Tests

- If a repo's own rules explicitly define a different test scope (e.g. a component library), the repo rules take precedence.
- Before writing a test, check the existing tests written by colleagues in the repo and follow them. In an existing test file, follow its style and libraries, and never mix two assertion libraries or two mocking libraries in one file. Repo-specific details are in the repo's rule files.
- If a change has no unit-testable logic (e.g. DOM/aria wiring, styling), write no test.
- If a change has UI behaviour, accessibility or a user flow that unit tests do not cover, follow the repo's own test scope (below).
- If unsure whether a test is in scope, ask before writing it.
- Never delete or weaken an existing test unless I ask.
- Do not add a new test library or package without asking. Use the assertion, mocking and test-data libraries the repo already uses.

## Project

Web app for tracking consumption. pnpm + Turborepo monorepo in `src/`: the app is `src/apps/web`
(React 19, TypeScript, Vite, React Compiler), shared packages in `src/packages/*`.

Stack: Tailwind 4 + HeroUI, TanStack Router / Query / Form, Zustand, Zod, i18next (`public/locales/{cs,en}`),
Vitest + Testing Library, Playwright (e2e). Architecture: Feature-Sliced Design. Node 24 ([src/.nvmrc](src/.nvmrc)).

### Commands (run in `src/`)

- `pnpm lint` (zero warnings), `pnpm check-types`, `pnpm build`
- `pnpm test` unit + component tests (Vitest, all workspaces); `pnpm test:ci` the same for CI (non-watch);
  `pnpm test:e2e` Playwright e2e tests (first run: `pnpm --filter web exec playwright install chromium`; config in
  [src/apps/web/playwright.config.ts](src/apps/web/playwright.config.ts), helpers in
  [src/apps/web/e2e/support/mockApi.ts](src/apps/web/e2e/support/mockApi.ts)).
  One file: `pnpm --filter web exec vitest run <path>`.
- `pnpm --filter web dev` starts the dev server (port 3002)
- `pnpm format` runs Prettier

### Default behavior

- Reuse the layout of the reference page [src/apps/web/src/pages/Home.tsx](src/apps/web/src/pages/Home.tsx); do not invent new patterns.
- When unsure, read existing code (e.g. `features/auth`) and follow the established patterns.
- Do not duplicate existing logic. Prefer the simpler solution.

## Test scope of this repo (takes precedence over the global test rules)

- Unit and component tests: co-located in a `__tests__/` folder next to the code, `*.test.ts(x)`,
  Vitest + Testing Library, run by `pnpm test`. No snapshots.
- E2E tests: `src/apps/web/e2e/`, `*.spec.ts`, Playwright (Chromium), API mocked via route interception,
  run by `pnpm test:e2e`.
- There is no QA tester: do not write `../qa/` scenario files. E2E tests and the PR description cover UI flows.

## Coding rules

Rules live in the files listed below. Read the "always" files before any code change; read the others when you touch
matching files.

| Rule file                                                | Read                                                          | Covers                                     |
| -------------------------------------------------------- | ------------------------------------------------------------- | ------------------------------------------ |
| [ai/rules/architecture.md](ai/rules/architecture.md)     | always                                                        | FSD layers, segments, where code goes      |
| [ai/rules/simplicity.md](ai/rules/simplicity.md)         | always                                                        | simple vs complex, abstraction, priority   |
| [ai/rules/react.md](ai/rules/react.md)                   | `src/apps/web/src/**/*.{ts,tsx}`                              | components, TypeScript, memoization, state |
| [ai/rules/naming-imports.md](ai/rules/naming-imports.md) | `src/apps/web/src/**/*.{ts,tsx}`                              | naming, `@web/*` alias, import groups      |
| [ai/rules/data-fetching.md](ai/rules/data-fetching.md)   | `features/`, `entities/`, `shared/api/` in `src/apps/web/src` | api layers, Query, Zustand, Zod            |
| [ai/rules/tailwind.md](ai/rules/tailwind.md)             | `src/**/*.{tsx,css}`                                          | Tailwind, HeroUI                           |
| [ai/rules/visual-pattern.md](ai/rules/visual-pattern.md) | `pages/`, `widgets/`, `shared/ui/` in `src/apps/web/src`      | page layout, copy `Home.tsx`               |
| [ai/rules/routing.md](ai/rules/routing.md)               | `app/routes/`, `app/router/`, `pages/` in `src/apps/web/src`  | TanStack Router file routes                |
| [ai/rules/forms.md](ai/rules/forms.md)                   | `use*Form.ts`, `*Form*.tsx`, `src/packages/schemas/`          | TanStack Form + Zod                        |
| [ai/rules/testing.md](ai/rules/testing.md)               | `*.test.ts(x)`, `__tests__/`, `src/apps/web/e2e/`             | unit, component and e2e test conventions   |

If rules conflict: [ai/rules/simplicity.md](ai/rules/simplicity.md) priority order decides logic and structure,
[ai/rules/visual-pattern.md](ai/rules/visual-pattern.md) decides layout.
Full reference docs (not auto-loaded, partly outdated): [docs/ui-coding-rules.md](docs/ui-coding-rules.md),
[docs/tailwind-styling-rules.md](docs/tailwind-styling-rules.md), [docs/forms-guide.md](docs/forms-guide.md),
[docs/visual-pattern.md](docs/visual-pattern.md), [docs/code-review-checklist.md](docs/code-review-checklist.md).

## Tasks

When asked to do one of these, follow the procedure file (it references the rules above):

| Task                  | Procedure                                              |
| --------------------- | ------------------------------------------------------ |
| write or update tests | [ai/tasks/write-tests.md](ai/tasks/write-tests.md)     |
| review code           | [ai/tasks/code-review.md](ai/tasks/code-review.md)     |
| create a component    | [ai/tasks/new-component.md](ai/tasks/new-component.md) |
