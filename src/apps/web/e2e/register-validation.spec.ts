import { expect, mockApi, test } from "./support/mockApi";

test("registerEmptySubmitShowsValidationMessagesAndSendsNoRequest", async ({
  page,
}) => {
  const requests = await mockApi(page, "POST", "web/auth/register");

  await page.goto("/registrace");
  await page
    .locator("form")
    .getByRole("button", { name: "Registrovat se" })
    .click();

  await expect(page.getByText("Toto pole je povinné").first()).toBeVisible();
  await expect(
    page.getByText("Musíte souhlasit s podmínkami použití"),
  ).toBeVisible();
  await expect(page).toHaveURL(/\/registrace$/);
  expect(requests).toHaveLength(0);
});
