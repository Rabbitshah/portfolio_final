import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

const background = { light: "rgb(245, 243, 238)", dark: "rgb(11, 12, 15)" };

const focusRing = { light: "rgb(184, 58, 10)", dark: "rgb(255, 122, 69)" };

const toggle = (page: Page) =>
  page.getByRole("button", { name: "Toggle light and dark theme" });

for (const system of ["light", "dark"] as const) {
  const chosen = system === "light" ? "dark" : "light";

  test.describe(`system ${system}`, () => {
    test.use({ colorScheme: system });

    test("follows the system, and the toggle choice survives a reload", async ({
      page,
    }) => {
      await page.goto("/");
      const body = page.locator("body");
      await expect(body).toHaveCSS("background-color", background[system]);
      await page.keyboard.press("Tab");
      await expect(toggle(page)).toHaveCSS("outline-color", focusRing[system]);

      await toggle(page).click();
      await expect(body).toHaveCSS("background-color", background[chosen]);

      await page.reload();
      await expect(page.locator("html")).toHaveAttribute("data-theme", chosen);
      await expect(body).toHaveCSS("background-color", background[chosen]);
    });

    test(`chosen ${chosen} theme: no horizontal scroll at 390px, axe passes`, async ({
      page,
    }) => {
      await page.setViewportSize({ width: 390, height: 844 });
      await page.goto("/");
      await toggle(page).click();
      await page.reload();
      await expect(page.locator("html")).toHaveAttribute("data-theme", chosen);

      const { scrollWidth, innerWidth } = await page.evaluate(() => ({
        scrollWidth: document.documentElement.scrollWidth,
        innerWidth: window.innerWidth,
      }));
      expect(scrollWidth).toBeLessThanOrEqual(innerWidth);

      const { violations } = await new AxeBuilder({ page }).analyze();
      expect(violations).toEqual([]);
    });
  });
}

test("the native cursor is visible everywhere", async ({ page }) => {
  await page.goto("/");
  await page.mouse.move(200, 200, { steps: 5 });
  const hidden = await page.evaluate(() =>
    [document.documentElement, ...document.querySelectorAll("*")]
      .filter((el) => getComputedStyle(el).cursor === "none")
      .map((el) => el.tagName),
  );
  expect(hidden).toEqual([]);
});
