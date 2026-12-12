import { csrfHeaders, expect, mockApi, test } from "./support/mockApi";

const session = { email: "jan@example.com", accessToken: "e2e-access-token" };

test("logoutClearsStoredSessionAndPrivateRouteRedirectsToLogin", async ({
  page,
}) => {
  // Seed only once: logout must not be undone by the script running on the next page load
  await page.addInitScript((storedSession) => {
    if (sessionStorage.getItem("e2e-seeded")) return;
    sessionStorage.setItem("e2e-seeded", "true");
    sessionStorage.setItem(
      "auth-storage",
      JSON.stringify({ state: { session: storedSession }, version: 0 }),
    );
  }, session);
  await mockApi(page, "GET", "web/auth/refreshToken", {
    body: session,
    headers: csrfHeaders,
  });
  const logoutRequests = await mockApi(page, "POST", "web/auth/logout");

  await page.goto("/");
  await page
    .getByRole("button", { name: "Otevřít přihlašovací formulář" })
    .first()
    .click();
  await page.getByRole("button", { name: "Odhlásit se" }).click();

  await expect.poll(() => logoutRequests.length).toBe(1);
  await expect
    .poll(() => page.evaluate(() => sessionStorage.getItem("auth-storage")))
    .toBeNull();

  await page.goto("/test");

  await expect(page).toHaveURL(/\/prihlaseni$/);
});
