import { expect, test } from "@playwright/test";

test("navigation highlights sections in page order", async ({ page }) => {
  await page.goto("/");
  const navigation = page.getByRole("navigation", { name: "Main navigation" });
  for (const [id, label] of [
    ["about", "About"],
    ["experience", "Experience"],
    ["skills", "Skills"],
    ["projects", "Projects"],
    ["publications", "Publications"],
    ["education", "Education"],
  ]) {
    await page.locator(`#${id}`).evaluate((element) => {
      window.scrollTo({
        top: window.scrollY + element.getBoundingClientRect().top - 110,
        behavior: "instant",
      });
    });
    await expect(navigation.getByRole("link", { name: label, exact: true }))
      .toHaveAttribute("aria-current", "location");
    await expect(navigation.locator('[aria-current="location"]')).toHaveCount(1);
  }
});

test("mobile navigation is accessible and scrolls on small screens", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 568 });
  await page.goto("/");
  const toggle = page.getByRole("button", { name: "Toggle navigation" });
  const menu = page.locator("#mobile-navigation");
  await expect(toggle).toHaveAttribute("aria-expanded", "false");
  await expect(menu).toBeHidden();
  await toggle.click();
  await expect(toggle).toHaveAttribute("aria-expanded", "true");
  await menu.getByRole("link", { name: "Contact" }).scrollIntoViewIfNeeded();
  await expect(menu.getByRole("link", { name: "Contact" })).toBeInViewport();
  await page.keyboard.press("Escape");
  await expect(menu).toBeHidden();
  await expect(toggle).toBeFocused();
  await toggle.click();
  await menu.getByRole("link", { name: "Contact" }).click();
  await expect(menu).toBeHidden();
  await expect(page).toHaveURL(/#contact$/);
});

test("theme changes text color and persists across reloads", async ({ page }) => {
  await page.goto("/");
  const heading = page.getByRole("heading", { level: 1 });
  const darkColor = await heading.evaluate((element) => getComputedStyle(element).color);
  await page.getByRole("button", { name: "Switch to light theme" }).click();
  await expect(page.locator("html")).toHaveClass(/light/);
  const lightColor = await heading.evaluate((element) => getComputedStyle(element).color);
  expect(lightColor).not.toBe(darkColor);
  await page.reload();
  await expect(page.locator("html")).toHaveClass(/light/);
  await page.getByRole("button", { name: "Switch to dark theme" }).click();
  await expect(page.locator("html")).toHaveClass(/dark/);
});

test("tablet navigation keeps the brand on one line", async ({ page }) => {
  await page.setViewportSize({ width: 768, height: 800 });
  await page.goto("/");
  const brand = page.locator("header > div > a");
  const dimensions = await brand.evaluate((element) => ({
    height: element.getBoundingClientRect().height,
    lineHeight: parseFloat(getComputedStyle(element).lineHeight),
  }));
  expect(dimensions.height).toBeLessThanOrEqual(dimensions.lineHeight + 1);
  await expect(page.getByRole("navigation", { name: "Main navigation" })).toBeVisible();
});
