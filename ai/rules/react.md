# React and TypeScript

Tooling is the source of truth: `pnpm lint` (zero warnings) and `pnpm check-types` in `src/`.

## Components

- Arrow functions, no `React.FC`; props typed in the parameters.
- Every component has an explicit `<ComponentName>Props` interface (may stay in the component file if not shared).
- One component per file. Small trivial fragments may stay inline; anything with its own props interface or a
  significant UI unit (Card, Row, Item) gets its own file.
- Named exports for components, hooks and utilities. Pages are the exception: default export.
- React 19: `ref` is a normal prop, never `forwardRef`. `displayName` only for HOCs.
- No logic in UI components beyond trivial local state; orchestration goes to a hook in `model/`.
- Handlers: prefer a named function; short one-off inline callbacks are fine.
- Hooks are declared as `function useX()`.

## Memoization (React Compiler is enabled)

- Do not use `useMemo`, `useCallback` or `React.memo` by default.
- `useMemo` only for provably expensive work on large data. `React.memo` only for a measured render problem.
- If you cannot justify it, do not memoize.

## TypeScript

- Strict mode, no `any`.
- Zod schemas are the source of validation types: `type X = z.infer<typeof xSchema>`.

## State

- Server data: TanStack Query. Local UI state: `useState`. Shared client state: Zustand store in `model/store`
  (never server data).
