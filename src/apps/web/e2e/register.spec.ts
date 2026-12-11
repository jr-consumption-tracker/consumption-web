import { expect, mockApi, test } from "./support/mockApi";

import type { Page } from "@playwright/test";

const email = "jan@example.com";
const password = "Test1234pass";

async function fillRegisterForm(page: Page) {
  await page.goto("/registrace");
  const form = page.locator("form");
  await form.getByRole("textbox", { name: "Email" }).fill(email);
  await form.getByLabel("Heslo", { exact: true }).fill(password);
  await form.getByLabel("Potvrzení hesla").fill(password);
  // HeroUI covers the native input with a styled control, so click what a user sees
  await form.locator('[data-slot="checkbox-control"]').click();
  await form.getByRole("button", { name: "Registrovat se" }).click();
}

test("registerSuccessRedirectsToSuccessPage", async ({ page }) => {
  const requests = await mockApi(page, "POST", "web/auth/register");

  await fillRegisterForm(page);

  await expect(page).toHaveURL(/\/registrace-uspech\?email=/);
  await expect(page.getByRole("heading", { name: "Úspěšná registrace" })).toBeVisible();
  expect(requests).toHaveLength(1);
  expect(requests[0].postDataJSON()).toMatchObject({ email, password });
});

test("registerErrorShowsMessageAndStaysOnPage", async ({ page }) => {
  await mockApi(page, "POST", "web/auth/register", { status: 500, body: {} });

  await fillRegisterForm(page);

  await expect(
    page.getByText("Registrace skončila chybou, zkuste to prosím znovu."),
  ).toBeVisible();
  await expect(page).toHaveURL(/\/registrace$/);
});
