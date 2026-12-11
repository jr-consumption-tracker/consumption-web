# Task: write or update tests

Follow [ai/rules/testing.md](../rules/testing.md) (scope, mocking, naming, structure) and the test scope in
[AGENTS.md](../../AGENTS.md).

- Unit and component tests (Vitest + Testing Library): co-located, run with `pnpm test`.
- E2E tests (Playwright, `src/apps/web/e2e/`, mocked API): run with `pnpm test:e2e`.
- Pick the kind by the change: logic and component behaviour -> unit or component test; user flows across pages -> e2e test.
- No snapshot tests and no QA scenario files.

Run the relevant command from `src/` and report the result.
