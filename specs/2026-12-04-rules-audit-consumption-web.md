# Rules audit: consumption-web (2026-12-04)

Read-only audit. Reuses `repos/specs/2026-12-04-test-audit-consumption-web.md` (test conventions, authorship) and adds what was missing.
Only repo under `repos/private/`: `consumption-web` (`specs/` holds the earlier spec `2026-11-27-claude-rules-restructure.md`).

## Phase 1 - Discovery

### Repo

| Item | Value |
|---|---|
| Path | `private/consumption-web` (clone is the folder itself; remote `jr-consumption-tracker/consumption-web`) |
| Stack | pnpm 11 + Turborepo monorepo in `src/`: app `src/apps/web` (React 19, TypeScript, Vite, React Compiler, Tailwind 4, HeroUI, TanStack Router/Query/Form, Zustand, Zod, i18next), packages `src/packages/{components,hooks,schemas,styles,utils,eslint-config,typescript-config}`. FSD architecture. |
| Test frameworks | Vitest 4 (`jsdom`, `globals: false`, setup = jest-dom), Testing Library (react, user-event, jest-dom). No Playwright, Cypress, MSW. |
| Branch / state | On `chore/restructure-ai-rules`, `HEAD == origin/main` (f722380). The whole rules restructure from `specs/2026-11-27-claude-rules-restructure.md` is UNCOMMITTED: 3 agents modified, `CLAUDE.md`, `AGENTS.md`, `.github/copilot-instructions.md`, `docs/ui-coding-rules.md` modified, 6 skills + `commands/release.md` deleted (staged), `.claude/rules/` untracked (10 files). The earlier test audit read `origin/main`, i.e. the OLD rules; this audit reads the working tree. |
| Other branches | `origin/develop`: 0 test files (6 commits behind main, 1 ahead: Docker build and deploy pipeline). `origin/fix-duplicate-api-path-prod`: same 5 test files as main, differs only in `shared/api/axiosMainApi.ts`. Dependabot branches: nothing relevant. |

### Rule files (all tracked unless noted)

| File | Summary |
|---|---|
| `CLAUDE.md` (50 lines, modified) | Stack, commands (`pnpm lint`, `check-types`, `build`, `--filter web test`, `--filter web dev` port 3002, `format`), imports `architecture.md` and `simplicity.md`, table of the other rule files, conflict order, default behaviour (copy `Home.tsx`, read `features/auth`), agents routing (tests -> `test-writer`, review -> `code-reviewer`, component -> `component-generator`). |
| `AGENTS.md` (5 lines, modified) | Pointer to `CLAUDE.md` and `.claude/rules/`. |
| `.github/copilot-instructions.md` (6 lines, modified) | Pointer to `CLAUDE.md`, rules, priority order. |
| `.claude/rules/architecture.md` | FSD layers, segments, where shared code goes, types and constants. Always loaded. |
| `.claude/rules/simplicity.md` | Priority simplicity > ergonomics > FSD, rule of 3, simple vs complex, refactoring. Always loaded. |
| `.claude/rules/react.md` (paths: `src/apps/web/src/**/*.{ts,tsx}`) | Components, React Compiler memoization, TypeScript, state. |
| `.claude/rules/naming-imports.md` (same paths) | Naming, `@web/*` alias, import groups, barrels. |
| `.claude/rules/data-fetching.md` | `axiosMainApi` -> `api/*Api.ts` -> `use*Api.ts` -> feature hook; Zod; Zustand. |
| `.claude/rules/tailwind.md` | Inline Tailwind, `cn()`, no JS style files, `@layer components`, `tv()`, HeroUI. |
| `.claude/rules/visual-pattern.md` | Copy `pages/Home.tsx` structure; content-only changes. |
| `.claude/rules/routing.md` | TanStack file routes, pathless groups, Czech slugs, thin route files. |
| `.claude/rules/forms.md` | TanStack Form + Zod + HeroUI, reference `features/auth`. |
| `.claude/rules/testing.md` (paths: `src/**/*.test.{ts,tsx}`, `src/**/__tests__/**`) | Run `pnpm test` from `src/apps/web`; no globals; tests in `__tests__/` next to code; always mock (`vi.mock`), mock `react-i18next`; RTL `render`/`screen`, `cleanup` + `clearAllMocks` in `afterEach`, prefer user-event; names `testMethodNameSuccess` / `Failure`; one case per test, `test.each` for variants; always happy path and error path; `@web` alias in `vitest.config.ts`. |
| `.claude/agents/test-writer.md` (modified) | Follow `testing.md`; run `pnpm test` from `src/apps/web` and report. |
| `.claude/agents/code-reviewer.md` (modified) | Read matching rules, use `docs/code-review-checklist.md` (Czech); checks FSD, duplication, error handling, abstraction, memoization; output with file/line. |
| `.claude/agents/component-generator.md` (modified) | Read listed rule files; FSD layer, inline Tailwind, no UI logic, reuse, copy `Home.tsx`. |
| `.github/pull_request_template.md` (Czech, unchanged) | Checklist incl. "Testy prochazi (`pnpm test`)". |
| `docs/*.md` (7 files, Czech, referenced as "partly outdated") | Long reference docs, not auto-loaded. No test guidance. |
| Not present | No `.claude/settings*.json`, no `.claude/commands`, no `CLAUDE.local.md`, no `.claude/skills` (deleted in the working tree). |

## Phase 2 - Audit

### 2.1 Rules vs. global rules (`repos/CLAUDE.md`)

| # | Area | Finding | Kind |
|---|---|---|---|
| 1 | Communication | Rule files, agents and `CLAUDE.md` are English. `docs/*` and the PR template are Czech (docs are flagged outdated, PR template is a GitHub template). | OK (Czech in docs/template is pre-existing) |
| 2 | Workflow / specs | `../specs/` relative to the git root = `private/specs/`, exists and already holds the restructure spec. | OK |
| 3 | Workflow / rule files in repo | Global L16 now says rule files in `private/` repos are tracked on purpose and may be edited. `CLAUDE.md`, `AGENTS.md`, `.claude/*` follow that. | OK |
| 4 | Global file glitch (not ours to change) | `repos/CLAUDE.md` L17 is a leftover fragment "inside the repository." after the L16 rewrite. | note for you |
| 5 | Tests / scope | `testing.md` has no scope statement and tells to test components (RTL `render`, user-event). Global L22 says UI behaviour and interaction are QA's e2e, L23 allows a repo rule to define another scope. Today it is a conflict by omission. | conflict by omission |
| 6 | Tests / agents routing | `CLAUDE.md` L47 routes "write tests" to `test-writer`, which has no scope limit. Same conflict by omission. | conflict by omission |
| 7 | Tests / QA scenario file | Global L26 writes a scenario file to `../qa/YYYY-MM-DD-<JIRA-KEY>-<short-name>.md` for a tester. This repo has no tester, no Jira key, and `private/qa/` does not exist. The rule is not applicable as written. | not applicable |
| 8 | Tests / follow colleagues | Global L24 says follow colleagues' tests. There are none; the only convention is my own (all 5 tests). `testing.md` documents a naming format that my tests do not use (2.3). | wording gap |
| 9 | Tests / mocking and packages | Global L24 "never mix libraries in one file" and L29 "no new test package without asking": consistent with `testing.md` (one library, Vitest + RTL). Global L21 "deterministic, no real network": consistent (`axios` and stores mocked). | OK |
| 10 | Tests / never weaken | Global L28: no rule here contradicts it. | OK |
| 11 | Duplicates | Run command for tests is in `CLAUDE.md` L14 (`pnpm --filter web test`) and `testing.md` L9 (`pnpm test` from `src/apps/web`) and `test-writer.md` L9: three places, same command in two forms. | duplicate (minor) |

### 2.2 Rules vs. code

| Rule (file) | Check | Result |
|---|---|---|
| `pnpm build` (`CLAUDE.md` L13) | No workspace defines a `build` script: web has only `build:development`, `build:test`, `build:production`, `build:ci`; packages have none. Root `build` is `turbo run build`. Not run (read-only). | looks broken: `pnpm build` has no task to run |
| `pnpm lint`, `pnpm check-types`, `pnpm format` | Defined at the root (turbo or prettier); packages define `lint`/`check-types`. | OK |
| `pnpm --filter web test` / `dev`, port 3002 | Package name is `web`; `test` = `vitest run`, `dev` = `vite`; port 3002 in `vite.config.ts`. | OK |
| Root `pnpm test`, `pnpm test:ci` | Both are `echo` stubs ("No tests configured"). CI (`ci.yml`) runs `pnpm test:ci`, so CI runs NO tests. The PR template says "Testy prochazi (`pnpm test`)": at the root that is the echo. | stale / misleading (outside rule files) |
| `testing.md` L9 `pnpm test`, `test:watch` from `src/apps/web` | Both exist. | OK |
| `testing.md` L19 `@web` alias in `vitest.config.ts` | Present. | OK |
| `testing.md` L12 `__tests__/` + `<Subject>.test.ts(x)` | True for all 5 files (one is `axiosMainApi.refreshSession.test.ts`). | OK |
| `testing.md` L13 mock `react-i18next` as `t: key => key` | Done in the 3 component tests. | OK |
| `testing.md` L14-15 `cleanup`, `clearAllMocks` in `afterEach`; user-event | 3 files use cleanup/clearAllMocks, 2 use user-event. | OK |
| `testing.md` L16 names `testMethodNameSuccess` / `Failure` | Real names are `test<Subject><Behavior>` (e.g. `testRefreshSessionFailureCallsLogout`, `testRendersAvatarWhenAuthenticated`); Success/Failure suffix only in the axios tests. | stale / conflicts with practice |
| `testing.md` L17 `test.each` for variants | No `test.each` or `it.each` anywhere. | unused (guidance only) |
| `testing.md` L13 "Always mock dependencies" | `authStore.test.ts` uses the real store, mocks only storage. | overstated |
| `testing.md` L18 "always cover happy and error path" | True for axios; component tests cover render and click only. | overstated |
| Paths in `architecture.md`, `data-fetching.md`, `forms.md`, `routing.md`, `visual-pattern.md` (`features/auth`, `useRegisterForm.ts`, `RegisterForm`, `registerSchema.ts` in `model/schemas/`, `Home.tsx`, `widgets/home/`, `shared/api/axiosMainApi.ts`, `app/router/router.tsx`, route groups, `/prihlaseni`, `registerSuccessSearchSchema`) | All exist. `routeTree.gen.ts` is tracked at `src/apps/web/src/routeTree.gen.ts` (the rule does not give its path). `defaultPreload: "intent"` and `autoCodeSplitting: true` present. | OK |
| `@repo/*` packages, `SubmitButton`, `PasswordInput`, `Checkbox`, `FormHeading`, `Alert`, `cn()` from `@repo/utils` | All exist. | OK |
| `tailwind.md` `tv()` | `tailwind-variants` is a dependency but `tv(` is not used anywhere. | rule without any example |
| Agents reference `docs/code-review-checklist.md`, `.claude/rules/*` | Exist. No reference to removed skills anywhere (docs, README, agents). | OK |
| Versions in rules | `CLAUDE.md` lists no versions or counts. CI uses `pnpm` 10.33.0 while `packageManager` is `pnpm@11.9.0` (outside rule files). | OK / note |

### 2.3 Tests

All 5 files, 564 lines, added 2026-07-18, all mine. Same on `main` and `fix-duplicate-api-path-prod`; none on `develop`.

| File | Type | Matches global unit-only rule | Matches `testing.md` |
|---|---|---|---|
| `features/auth/model/store/__tests__/authStore.test.ts` | unit (store logic, jsdom storage) | yes | partly: real store, no mocks; names `test<Subject><Behavior>` |
| `shared/api/__tests__/axiosMainApi.refreshSession.test.ts` | unit (mocked axios and store) | yes | yes (names with Success/Failure) |
| `features/auth/ui/LoginButton/ui/__tests__/LoginButtonTrigger.test.tsx` | component render | no | partly (naming) |
| `features/auth/ui/LoginButton/ui/__tests__/LoginPopoverLoggedIn.test.tsx` | component render + click | no | partly |
| `features/auth/ui/LoginButton/ui/__tests__/LoginPopoverWrapper.test.tsx` | component interaction (children mocked, borderline) | no (borderline) | partly |

No integration or e2e tests. Not covered: other features, hooks, validators, mappers, `packages/*`.

### 2.4 Agents and commands

| Agent | Finding |
|---|---|
| `test-writer` | Now delegates to `testing.md` (good, no duplicate rules). Has no scope: can write component tests and, by routing, anything. Inherits the stale naming and "always" wording from `testing.md`. |
| `code-reviewer` | No test checks (e.g. test scope, naming). No conflict. |
| `component-generator` | No test mention. No conflict. |
| Commands | `commands/release.md` and `open-pr` skill were empty files and are deleted in the working tree: no dangling reference found. |

### 2.5 Incomplete or unclear

1. No test scope statement anywhere (see 2.1 rows 5-6); the decision is in the proposal.
2. No single-test command (`vitest run <path>`) and no hint that root `pnpm test` / `test:ci` are stubs.
3. `pnpm build` in `CLAUDE.md` does not map to a defined script (2.2); `build:ci` is what CI's web build would use.
4. CI never runs the tests (2.2), so the "Testy prochazi" PR checklist item is unchecked in practice. Not a rule-file problem, but the rule files should not claim otherwise.
5. `routeTree.gen.ts` location is not stated in `routing.md` (minor).
6. The rules restructure is uncommitted; `HEAD` still equals `origin/main`, so a fresh checkout has the old long `CLAUDE.md`/`AGENTS.md` and the skills.
