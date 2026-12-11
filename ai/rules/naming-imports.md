# Naming and imports

## Naming

- Components, component files, types, interfaces: `PascalCase`.
- Hooks and stores: `useX` (`camelCase`). Utilities: `camelCase`. Zod schemas: `xSchema`.
- Slice and component folders: `camelCase`. Layer and technical folders (`ui`, `model`, `api`, `lib`): lowercase.
  No `snake_case` or `kebab-case` folders.
- Component names describe what it is or does, never the layer: no `Page`, `Widget`, `Component`, `Hook` suffix.
  List = entity + `List`/`Table`, form = entity + `Form`; create vs edit is a prop, not a name.
- API: `api/<group>Api.ts` holds endpoint functions named after the backend operation;
  `api/use<Group>Api.ts` holds `use<Operation>Query|Mutation` hooks.
- Feature hooks are named after the use-case, not after an endpoint.

## Imports

- Use the `@web/*` alias (maps to `src/apps/web/src`) across slices; relative imports only inside one slice
  and never deeper than 2 levels (`../../`).
- Group with blank lines: external libraries, `@repo/*` and other aliases, relative; `import type` last.
- `index.ts` is only the public API of a slice. No general barrel files re-exporting unrelated modules.
- Otherwise import from the concrete file.
- Internal packages only through their public entry (`@repo/hooks`, `@repo/schemas`).
