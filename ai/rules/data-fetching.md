# Data fetching

Chain: `shared/api/axiosMainApi` → `api/*Api.ts` → `api/use*Api.ts` → optional feature hook in `model/`.
Reference implementation: `src/apps/web/src/features/auth`.

- `axiosMainApi` lives only in `shared/api/` and is the only Axios instance. Features never create their own.
- `api/*Api.ts`: low-level endpoint functions only, one per backend operation.
- `api/use*Api.ts`: TanStack Query/mutation hooks over those functions, nothing else.
- Hooks in `model/` never call Axios directly and never duplicate endpoints or query definitions.
- A component may use a query hook directly; add a feature hook only to orchestrate (see `simplicity.md`).
- Validate API data and forms with Zod (schemas shared across apps live in `@repo/schemas`);
  derive types with `z.infer`.
- Zustand stores hold client state only, one store per feature in `model/store`.
- Domain types live in `model/types`; do not define types in `api/` or `lib/`.
