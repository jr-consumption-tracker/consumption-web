# Auth and form validation tests

## Goal

Cover login, registration and session handling with tests that catch regressions and data-leak mistakes. Existing
tests already cover: `authStore` storage selection and logout clearing, `refreshSession` (8 unit tests), login and
register happy/error e2e, private-route redirect.

## Scope

In: new unit tests (Vitest) and e2e tests (Playwright, API mocked). No app code changes.
Out: real backend, real XSS/penetration testing, storing the session outside browser storage (separate issue).

## Test list (12 tests, needs approval because > 10)

Unit, `apps/web/src/features/auth/model/schemas/__tests__/registerSchema.test.ts`
1. `testRegisterSchemaAcceptsValidValues`
2. `testRegisterSchemaRejectsInvalidValuesWithMessageKey` (`it.each`: empty/invalid/too long email; password missing
   lowercase/uppercase/number, too short, too long; mismatch; terms not accepted)

Unit, `apps/web/src/features/auth/model/schemas/__tests__/passwordResetSchema.test.ts`
3. `testPasswordResetSchemaRejectsInvalidValuesWithMessageKey` (`it.each`: weak password, mismatch; plus one valid row)

Unit, `apps/web/src/shared/api/__tests__/axiosMainApi.interceptors.test.ts`
4. `testRequestAddsBearerTokenFromSession`
5. `testCsrfHeadersSentOnlyOnMutatingMethods` (`it.each` post/put/patch/delete sent, get not sent)
6. `testUnauthorizedResponseLogsOut`
7. `testForbiddenResponseRefreshesAndRetriesOnce` (second 403 is not retried again)

Unit, `apps/web/src/features/auth/model/hooks/__tests__/useLoginForm.test.ts`
8. `testHandleSubmitMapsValidationErrorsToFields`
9. `testHandleSubmitRedirectsWhenEmailNotVerified`

E2E, `apps/web/e2e/`
10. `logout.spec.ts`: logout clears `auth-storage` and a private route redirects to login again
11. `session-expired.spec.ts`: failed refresh (401) clears the session and redirects to login
12. `register-validation.spec.ts`: empty submit shows validation messages and sends no request

## Review (report only, no code change)

- Token destination: the request interceptor adds `Authorization` to every request of `axiosMainApi`. A call with an
  absolute URL to another origin would send the token there (axios ignores `baseURL` for absolute URLs). Nothing does
  that today; the finding is reported, not tested, because the test would fail.
- Session (incl. access token) is persisted in `localStorage`/`sessionStorage`: readable by any XSS. Design decision,
  separate issue.
- `console.error("API error:", error)` logs the full axios error; check it cannot contain request bodies with
  passwords in production.

## Acceptance criteria

- `pnpm test:ci` and `pnpm test:e2e` pass; `pnpm lint` has zero warnings.
- New tests follow existing style (no globals, `vi.mock`, camelCase names, no snapshots, role/label locators in e2e).
- Review findings listed in the final report.
