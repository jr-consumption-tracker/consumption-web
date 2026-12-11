# Styling (Tailwind 4 + HeroUI)

Priority: 1. Simplicity → 2. Readable `className` → 3. Consistency with design tokens (`src/packages/styles`).

## Rules

- Tailwind utility classes go **inline in `className`** in the component file. Use `cn()` to compose.
- Never extract styling into JS/TS: no `.styles.ts`, `styles.ts`, `sharedStyles.ts`, no shared styling utilities.
  No exceptions.
- Allowed approaches only: inline Tailwind, CSS `@layer components`, slot `className` API. Anything else is
  forbidden. If no rule fits, use inline Tailwind.
- A readable inline `className` beats a shorter one. Duplicated utility classes are fine.

## Simple vs complex

- **Simple** (few classes, ≤ 2–3 variants, one place, no combined states): inline only, no CSS class, no slots.
- **Complex** (long/unreadable, many variants, repeated, a reusable/domain pattern): move to
  CSS `@layer components`, or use the slot `className` API. Never to JS files.
- `@layer components` is a fallback: not for one-off styling, not just to shorten `className`.
- Rule of 3: inline → notice → `@layer components`.

## Variants

- Use Tailwind variants (`hover:`, `focus:`, `disabled:`, `data-*`, `aria-*`) for visual states.
  Not for business logic or in place of React state.
- More than 2–3 variants for one style is a signal to simplify.

## HeroUI

- Use HeroUI for behaviour, accessibility and interaction. Not for layout, typography or simple UI.
- Slot `className` API only when the component has several stylable parts or the root `className` is not enough.
