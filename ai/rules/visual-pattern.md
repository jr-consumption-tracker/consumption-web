# Visual pattern (page layout)

Source of truth: the real implementation in `src/apps/web/src/pages/Home.tsx` (sections in
`src/apps/web/src/widgets/home/`). Copying the reference beats interpreting rules. Consistency over creativity.

## Procedure

1. Find the most similar section in the reference page.
2. Copy its structure exactly (section, container, grid, cards, decoration).
3. Replace content only (text, data).
4. If nothing identical exists, reuse the closest section and adapt content only. Do not create a new layout.

## Rules

- A page is a sequence of full-width sections. No custom page-level layout wrappers.
- One layout pattern per section; never mix or nest layout systems.
- Do not change spacing, grid, radius or structure; do not "improve" or refactor copied layouts.
- Reuse the reference structures for hero, feature cards, pricing cards and CTA sections.
- Background decoration behaves as in the reference (absolute, non-interactive).
- Copy hover states, transitions and accessibility patterns exactly; add no new interaction patterns.
- Conflicts: reference page > new pattern; existing structure > modified layout; content-only change >
  structural rewrite; readability > visual effects.
