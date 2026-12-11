# Deployment hardening (CI, image, rollback)

## Goal

Close the weak spots found in the deployment review: lockfile guarantee, fragile gitops push, uncached/unhardened
nginx, slow Docker builds, no rollback.

## Scope

In: `.github/workflows/ci.yml`, `docker/Dockerfile`, `docker/prod/nginx.conf`, one new script and one new workflow.
Out: prod environment / `overlays/prod`, semantic-release, `consumption-gitops` changes, translating existing Czech
comments in untouched code.

## Planned changes

1. **Lockfile** (`ci.yml`): replace `pnpm install --frozen-lockfile || pnpm install --no-frozen-lockfile` with
   `pnpm install --frozen-lockfile` in both jobs.
2. **Gitops push**:
   - New `.github/scripts/update-gitops-tag.sh <tag>`: clones `consumption-gitops` (token passed via env, not inlined
     in the command), sets `newTag` in `apps/web/overlays/dev/kustomization.yaml`, commits, pushes with
     `git pull --rebase` + up to 3 retries. No-op when the tag is unchanged.
   - `ci.yml` calls the script and gets `concurrency: { group: gitops-dev, cancel-in-progress: false }` on the
     `build-and-push` job.
3. **nginx** (`nginx.conf`): gzip for text assets; `/assets/` with `Cache-Control: public, max-age=31536000,
   immutable`; `index.html` with `no-cache`; `X-Content-Type-Options: nosniff`, `Referrer-Policy`,
   `X-Frame-Options: DENY`. No CSP (needs separate analysis). `add_header` in a location replaces inherited
   headers, so the security headers are repeated per location via one `include`d snippet only if that stays
   simpler than repeating three lines.
4. **Dockerfile cache**: copy `pnpm-lock.yaml` + `pnpm-workspace.yaml` first, `pnpm fetch` (BuildKit cache mount for
   the store), then `COPY src/` and `pnpm install --frozen-lockfile --offline`. The dependency layer is then reused
   until the lockfile changes.
5. **Rollback**: new `.github/workflows/rollback.yml` (`workflow_dispatch`, input `image_tag`). Validates the
   format (`dev-<40 hex>`), checks the image exists in GHCR (`docker manifest inspect`), then runs the same script
   as item 2. Dev only, since prod does not exist yet.

## Acceptance criteria

- CI fails when `pnpm-lock.yaml` is out of date.
- Two quick merges to `main` both end up in the gitops repo (second waits or rebases).
- `docker build` works locally; a rebuild after a source-only change skips the install layer.
- Built image serves `/healthz`, SPA fallback, `Cache-Control` as above (checked with `curl -I` against a local
  container).
- Rollback workflow with an existing tag changes `newTag`; a non-existing tag fails before any commit.
- `pnpm lint`, `check-types`, `test:ci` unaffected (no app code touched).

## Tests

No unit-testable logic. Verification is a local Docker build and `curl` check; workflows are verified by the first
real run on the PR (cannot be run locally).
