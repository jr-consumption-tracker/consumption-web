# Simplicity and abstraction

Priority when rules conflict: **1. Simplicity → 2. Developer ergonomics → 3. Architecture (FSD).**
When unsure, choose the simpler solution, fewer layers, fewer files. Keep logic close to where it is used.

## Simple vs complex

- **Simple**: at most one query, only local `useState`, used in one place, no orchestration, one UI
  responsibility. Keep logic inline, no hook, no abstraction. Simple does not mean one file: split out a part
  that has its own clear responsibility (e.g. an icon, an SVG decoration).
- **Complex**: several queries/mutations, derived state, several UI parts, reusable use-case. Split into
  components, use hooks, apply the segment structure.
- If a simple solution loses readability or mixes responsibilities, switch to complex.

## Abstraction

- Rule of 3: 1× inline, 2× notice the pattern, 3× abstract. Abstract only if it has the same responsibility,
  a stable pattern and improves readability. Small duplication beats a generic abstraction.
- Reuse an existing solution only if it has the same use-case, complexity and behaviour.
- Needing more than 2–3 files to understand something means the structure is wrong.
- No hook for a plain `useState`, no extracting logic used once, no `constants/` for one-off values,
  no layers that add no value.
- A feature hook is optional: only for combining sources, side effects, derived state or a reusable workflow.
  Not for forwarding a single query.

## Refactoring

- Must reduce complexity. Delete useless abstractions instead of moving them (e.g. into `*Variants.ts`,
  `styles/`) or keeping them alive via re-exports.
- Reduce the number of concepts, not just the number of files.
