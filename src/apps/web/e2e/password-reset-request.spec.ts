import { expect, mockApi, test } from "./support/mockApi";

test("passwordResetRequestShowsSuccessPage", async ({ page }) => {
  const requests = await mockApi(page, "POST", "web/passwordReset/request");

  await page.goto("/zapomenute-heslo");
  const form = page.locator("form");
  await form.getByRole("textbox", { name: "Email" }).fill("jan@example.com");
  await form.getByRole("button", { name: "Obnovit heslo" }).click();

  await expect(page).toHaveURL(/\/zapomenute-heslo-uspech$/);
  await expect(page.getByText(/Pokud u nás máte účet/)).toBeVisible();
  expect(requests).toHaveLength(1);
  expect(requests[0].postDataJSON()).toEqual({ email: "jan@example.com" });
});
