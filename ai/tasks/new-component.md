# Task: create a React component

Generate components that follow the project rules.

## Before generating

Read these rule files: [ai/rules/architecture.md](../rules/architecture.md), [ai/rules/simplicity.md](../rules/simplicity.md), [ai/rules/react.md](../rules/react.md),
[ai/rules/naming-imports.md](../rules/naming-imports.md), [ai/rules/tailwind.md](../rules/tailwind.md), and [ai/rules/visual-pattern.md](../rules/visual-pattern.md) for pages and widgets
(plus [ai/rules/forms.md](../rules/forms.md) / [ai/rules/routing.md](../rules/routing.md) when relevant).

## Checklist

The rules themselves live in the rule files above; the points to verify before finishing:

- The component is in the correct FSD layer ([ai/rules/architecture.md](../rules/architecture.md)).
- Tailwind classes are inline in `className` ([ai/rules/tailwind.md](../rules/tailwind.md)).
- No logic in the UI component; orchestration goes to a hook ([ai/rules/react.md](../rules/react.md), [ai/rules/simplicity.md](../rules/simplicity.md)).
- An existing component is reused when it fits ([ai/rules/architecture.md](../rules/architecture.md), "Where to put shared code").
- The layout is copied from [src/apps/web/src/pages/Home.tsx](../../src/apps/web/src/pages/Home.tsx), no new layout pattern ([ai/rules/visual-pattern.md](../rules/visual-pattern.md)).
