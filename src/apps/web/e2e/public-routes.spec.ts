import { expect, test } from "./support/mockApi";

const routes = [
  { path: "/", heading: "Mějte své energie" },
  { path: "/cenik", heading: "Transparentní ceny bez překvapení" },
  { path: "/vlastnosti", heading: "Funkce aplikace" },
];

for (const { path, heading } of routes) {
  test(`publicRouteRenders ${path}`, async ({ page }) => {
    await page.goto(path);

    await expect(page.getByRole("heading", { level: 1 })).toContainText(
      heading,
    );
  });
}
