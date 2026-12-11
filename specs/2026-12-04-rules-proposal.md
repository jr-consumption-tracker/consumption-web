# Rules proposal: consumption-web (2026-12-04)

Based on `2026-12-04-rules-audit-consumption-web.md`. Nothing is changed yet. All files are tracked in git in `private/consumption-web`; Phase 4 would edit them in the working tree and not commit.

## 1. Decisions needed

### 1.1 Test scope

| Option | Meaning | Pros | Cons |
|---|---|---|---|
| (a) Global unit-only | Unit tests of stores, API modules, hooks, validators, mappers only. The 3 component tests do not match. | No repo-specific text. | No QA and no Playwright, so UI behaviour is untested; contradicts what the repo already does and its stack (Testing Library). |
| (b) Repo scope: unit + component tests (recommended) | Unit tests plus Testing Library component tests with collaborators mocked. No e2e, no Playwright, no snapshot tests. Allowed by global L23 ("repo's own rules explicitly define a different scope"). | Matches the 5 existing tests and the tooling; keeps UI behaviour covered without a tester; one short rule. | Component tests are slower to maintain than unit tests. |
| (c) Add Playwright | Own e2e suite in this repo. | Real UI coverage. | New package and CI setup (global L29: ask first); large for a personal project. Not proposed now. |

Recommendation: (b). Under (b) all 5 existing tests match; under (a) 3 do not (listed in 3).

### 1.2 The `../qa/` scenario rule (global L26)

| Option | Meaning |
|---|---|
| Keep | Write `private/qa/...` files for nobody; also needs a Jira key this repo does not use. |
| Replace with own Playwright | Same cost as 1.1 (c). |
| Skip (recommended) | State in `CLAUDE.md` that there is no tester: do not write `../qa/` scenario files; list manual test steps in the PR description ("Jak otestovat" section of the existing PR template). |

## 2. Exact changes (old -> new)

### 2.1 `CLAUDE.md`

Commands. The build and test lines need your confirmation of open question Q3 (I did not run anything).
OLD:
```
- `pnpm lint` (zero warnings), `pnpm check-types`, `pnpm build`
- `pnpm --filter web test` (Vitest); `pnpm --filter web dev` starts the dev server (port 3002)
```
NEW:
```
- `pnpm lint` (zero warnings), `pnpm check-types`, `pnpm --filter web build:ci`
- `pnpm --filter web test` (Vitest, single run), `pnpm --filter web test:watch`;
  one file: `pnpm --filter web exec vitest run <path>`. Root `pnpm test` and `pnpm test:ci` are stubs that run nothing.
- `pnpm --filter web dev` starts the dev server (port 3002)
```

New section after "## Default behavior" (before "## Agents"), for option (b) + skip:
```
## Tests

- Scope: unit tests (stores, API modules, hooks, validators, mappers) and Testing Library component tests with
  mocked collaborators. No e2e, Playwright or snapshot tests. Details: `.claude/rules/testing.md`.
- There is no QA tester: do not write `../qa/` scenario files. Put manual test steps in the PR description.
```
(Under option (a) the first bullet would read: "Scope: unit tests only; component and UI behaviour is not tested in this repo.")

Agents line L47:
OLD: `When asked to write tests, use the `test-writer` subagent.`
NEW: `When asked to write tests, use the `test-writer` subagent (scope: see Tests above).`

### 2.2 `.claude/rules/testing.md`

Insert after the heading paragraph (before "- Tests live in..."):
```
- Scope: unit tests and component tests (see `CLAUDE.md`). No e2e, Playwright or snapshot tests.
```
L13 OLD: `- Always mock dependencies (`vi.mock`); mock `react-i18next` as `useTranslation: () => ({ t: (key) => key })`.`
L13 NEW: `- Mock collaborators with `vi.mock` / `vi.hoisted`; the real store is fine when it is the unit under test. Mock `react-i18next` as `useTranslation: () => ({ t: (key) => key })`.`
L16 OLD: `- Test names are in English, format `testMethodNameSuccess` / `testMethodNameFailure`.`
L16 NEW: `- Test names are in English camelCase: `test<Subject><Behavior>`, e.g. `testRefreshSessionFailureCallsLogout`.`
L17 OLD: `- One case per test; use `test.each` / `it.each` for input variants.`
L17 NEW: `- One case per test; use `it.each` when several inputs share one assertion.`
L18 OLD: `- Always cover the happy path and the error path.`
L18 NEW: `- Cover the happy path and the main error path of logic; component tests cover render and the key interaction.`
L9 (duplicate of `CLAUDE.md`): OLD `Run from `src/apps/web`: `pnpm test` (single run), `pnpm test:watch`. Environment: jsdom, no globals —` NEW `Environment: jsdom, no globals —` (commands stay in `CLAUDE.md` only).

### 2.3 `.claude/agents/test-writer.md`

OLD: `You write tests for this project. Follow `.claude/rules/testing.md` (Vitest, mocking, naming, structure).
Run the tests with `pnpm test` from `src/apps/web` and report the result.`
NEW: `You write tests for this project. Follow `.claude/rules/testing.md` (scope, Vitest, mocking, naming, structure).
If a change needs an e2e or UI flow check, do not write it: say so in the final message.
Run the tests with `pnpm --filter web test` from `src/` and report the result.`

### 2.4 `.github/pull_request_template.md` (optional, Czech file)

OLD: `- [ ] Testy prochází (`pnpm test`).`
NEW: `- [ ] Testy prochází (`pnpm --filter web test`).`

### 2.5 No change proposed

`AGENTS.md`, `.github/copilot-instructions.md`, the other rule files, `code-reviewer.md`, `component-generator.md`, `docs/*` (flagged outdated in `CLAUDE.md`).

## 3. Tests that do not match the chosen scope (list only, nothing changes)

- Option (b): none; all 5 match.
- Option (a): `LoginButtonTrigger.test.tsx` (render), `LoginPopoverLoggedIn.test.tsx` (render + click), `LoginPopoverWrapper.test.tsx` (interaction, children mocked).

## 4. Open questions

1. Q1 Scope: (a), (b) or (c)? I recommend (b).
2. Q2 QA rule: skip as proposed, or keep / own Playwright?
3. Q3 `pnpm build`: no workspace defines a `build` script, so the root command looks broken; CI also runs `pnpm test:ci`, which is an echo, so CI runs no tests. Should the commands in `CLAUDE.md` be fixed as in 2.1 (rule files only), and do you want the CI/test scripts fixed separately (outside this task)? CI also pins pnpm 10.33.0 while `packageManager` says 11.9.0.
4. Q4 The restructure of the rule files (2026-11-27 spec) is uncommitted on `chore/restructure-ai-rules`. Commit it together with these edits or separately? (I do not commit.)
5. Q5 `tv()` rule in `tailwind.md`: `tailwind-variants` is installed but `tv(` is unused. Keep the rule as guidance or drop it?
6. Q6 `repos/CLAUDE.md` L17 holds a leftover fragment "inside the repository." (I do not touch that file.)
7. Q7 `origin/develop` has no tests and is 6 commits behind main; `fix-duplicate-api-path-prod` has the same tests. Nothing to audit further unless you want those branches' rules compared.
