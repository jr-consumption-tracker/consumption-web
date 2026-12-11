# Architecture (FSD)

App code is in `src/apps/web/src`; shared monorepo packages are in `src/packages/*`
(`components`, `hooks`, `schemas`, `utils`, `styles`). Import them via their public API (`@repo/hooks`, ...).

## Layers

`app → pages → widgets → features → entities → shared` — imports go **down only**.

- A slice never imports another slice of the same layer directly; go through its `index.ts`.
- Lower layers never import from `app/`.
- `app/` is the composition root: providers, router, layouts, global config, localization, routes. No feature
  logic, feature providers or business logic.
- `pages/` and `widgets/` are grouped by business area, not by backend controller or URL depth.
- `entities/` = "what is it" (data representation, simple read hooks, no orchestration).
  `features/` = "what do I do with it" (behaviour, workflows, feature hooks).

## Segments (only when the slice is complex)

- `ui/` presentational components.
- `model/` state, derived state, schemas, types, feature hooks (hooks only in `features/`).
- `api/` endpoint calls and query hooks.
- `lib/` pure utilities, no React, no types.
- Do not create empty or trivial folders; structure grows with complexity.

## Where to put shared code

- One feature only → inside that feature.
- Several features/widgets in this app → `shared/` (`shared/ui`, `shared/lib`, `shared/model`).
- Several apps → `src/packages/*`.
- Generic UI → `shared/ui`; business object representation → `entities/`.
- Look in the current feature, then `shared/`, then `packages/` before creating anything new.

## Types and constants

- UI-only types and props stay in the component file. Shared or domain types go to the slice's `model/types`.
- No standalone `types/` or `constants/` folders without a clear reason.
- Enums are runtime values, not types.
