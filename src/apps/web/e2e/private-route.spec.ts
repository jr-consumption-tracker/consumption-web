import { csrfHeaders, expect, mockApi, test } from "./support/mockApi";

test("privateRouteRedirectsToLoginWithoutSession", async ({ page }) => {
  await page.goto("/test");

  await expect(page).toHaveURL(/\/prihlaseni$/);
  await expect(page.getByRole("heading", { name: "Přihlášení" })).toBeVisible();
});

test("privateRouteStaysOpenWithSession", async ({ page }) => {
  const session = { email: "jan@example.com", accessToken: "e2e-access-token" };

  await page.addInitScript((storedSession) => {
    sessionStorage.setItem(
      "auth-storage",
      JSON.stringify({ state: { session: storedSession }, version: 0 }),
    );
  }, session);
  await mockApi(page, "GET", "web/auth/refreshToken", {
    body: session,
    headers: csrfHeaders,
  });

  await page.goto("/test");

  await expect(page).toHaveURL(/\/test$/);
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "Transparentní ceny bez překvapení",
  );
});
