import { expect, test } from "@playwright/test";

test("the homepage hero shows highlights without a personal portrait", async ({ page }) => {
  await page.goto("/");
  const hero = page.locator("main section").first();
  await expect(hero.locator("img")).toHaveCount(0);
  await expect(hero.getByText("Highlights", { exact: true })).toBeVisible();
  await expect(hero.getByText("Backend engineering & distributed systems")).toBeVisible();
});
