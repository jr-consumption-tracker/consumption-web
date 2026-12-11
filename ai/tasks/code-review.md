# Task: code review

Review code before commit or pull request. Focus on problems, not style.

## Before reviewing

- Read the rule files that match the changed files.
  - Always: [ai/rules/architecture.md](../rules/architecture.md), [ai/rules/simplicity.md](../rules/simplicity.md).
  - When relevant: [ai/rules/data-fetching.md](../rules/data-fetching.md), [ai/rules/forms.md](../rules/forms.md), [ai/rules/naming-imports.md](../rules/naming-imports.md), [ai/rules/react.md](../rules/react.md), [ai/rules/routing.md](../rules/routing.md), [ai/rules/tailwind.md](../rules/tailwind.md), [ai/rules/testing.md](../rules/testing.md), [ai/rules/visual-pattern.md](../rules/visual-pattern.md).
- Use [docs/code-review-checklist.md](../../docs/code-review-checklist.md) as a detailed checklist (written in Czech).

## What to check

- FSD layer violations and coupling between slices
- Violations of the rules in [ai/rules/architecture.md](../rules/architecture.md), [ai/rules/simplicity.md](../rules/simplicity.md) and the other matching rule files
- Duplicated logic
- Missing error handling
- Unnecessary abstraction (hooks without logic, wrappers, one-off `constants/`)
- Unjustified `useMemo` / `useCallback` / `React.memo`
- Inconsistency with existing code in the repository

## What to ignore

- Formatting (handled by Prettier and `pnpm lint`)
- Subjective preferences

## Output

List of specific issues with file and line references and fix suggestions.
