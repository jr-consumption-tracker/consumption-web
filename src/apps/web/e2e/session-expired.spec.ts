import { expect, mockApi, test } from "./support/mockApi";

const session = { email: "jan@example.com", accessToken: "e2e-access-token" };

test("expiredSessionClearsStorageAndPrivateRouteRedirectsToLogin", async ({
  page,
}) => {
  // Seed only once: the cleared session must not be restored on the next page load
  await page.addInitScript((storedSession) => {
    if (sessionStorage.getItem("e2e-seeded")) return;
    sessionStorage.setItem("e2e-seeded", "true");
    sessionStorage.setItem(
      "auth-storage",
      JSON.stringify({ state: { session: storedSession }, version: 0 }),
    );
  }, session);
  // 401, not 403: the app treats a 403 as an expired token and refreshes again
  const refreshRequests = await mockApi(page, "GET", "web/auth/refreshToken", {
    status: 401,
    body: {},
  });

  await page.goto("/test");

  await expect.poll(() => refreshRequests.length).toBe(1);
  await expect
    .poll(() => page.evaluate(() => sessionStorage.getItem("auth-storage")))
    .toBeNull();

  await page.goto("/test");

  await expect(page).toHaveURL(/\/prihlaseni$/);
});
