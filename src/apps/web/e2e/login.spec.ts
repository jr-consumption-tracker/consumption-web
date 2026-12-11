import { csrfHeaders, expect, mockApi, test } from "./support/mockApi";

const credentials = { email: "jan@example.com", password: "Test1234pass" };

test("loginSuccessRedirectsToHomeAndSignsIn", async ({ page }) => {
  const requests = await mockApi(page, "POST", "web/auth/login", {
    body: { email: credentials.email, accessToken: "e2e-access-token" },
    headers: csrfHeaders,
  });

  await page.goto("/prihlaseni");
  const form = page.locator("form");
  await form.getByRole("textbox", { name: "Email" }).fill(credentials.email);
  await form.getByLabel("Heslo", { exact: true }).fill(credentials.password);
  await form.getByRole("button", { name: "Přihlásit se" }).click();

  await expect(page).toHaveURL(/\/$/);
  await expect(
    page.getByRole("button", { name: "Přejít do aplikace" }).first(),
  ).toBeVisible();
  expect(requests).toHaveLength(1);
  expect(requests[0].postDataJSON()).toMatchObject(credentials);
});

test("loginErrorShowsMessageAndStaysOnPage", async ({ page }) => {
  await mockApi(page, "POST", "web/auth/login", {
    status: 400,
    body: { general: ["invalidCredentials"] },
  });

  await page.goto("/prihlaseni");
  const form = page.locator("form");
  await form.getByRole("textbox", { name: "Email" }).fill(credentials.email);
  await form.getByLabel("Heslo", { exact: true }).fill(credentials.password);
  await form.getByRole("button", { name: "Přihlásit se" }).click();

  await expect(
    page.getByText("Neplatné uživatelské jméno, nebo heslo."),
  ).toBeVisible();
  await expect(page).toHaveURL(/\/prihlaseni$/);
});
