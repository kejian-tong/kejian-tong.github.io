import { expect, test } from "@playwright/test";

test("static content remains visible without JavaScript", async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto("/");
  for (const selector of ["h1", "#about h2", "#projects h2", "#contact h2"]) {
    const opacity = await page.locator(selector).evaluate((element) => {
      let node: Element | null = element;
      let value = 1;
      while (node) {
        value *= Number(getComputedStyle(node).opacity);
        node = node.parentElement;
      }
      return value;
    });
    expect(opacity).toBe(1);
  }
  await context.close();
});

test("reduced motion keeps content visible without transforms", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const heading = page.getByRole("heading", { level: 1 });
  await expect(heading).toHaveCSS("opacity", "1");
  await expect(heading).toHaveCSS("transform", "none");
});

test("case study images and headings use exported assets and readable type", async ({ page, request }) => {
  await page.goto("/projects/twinder");
  await expect(page.getByRole("heading", { level: 1 })).not.toHaveCSS("font-size", "16px");
  const image = page.locator("article img");
  const src = await image.getAttribute("src");
  expect(src).toBeTruthy();
  expect((await request.get(src!)).ok()).toBeTruthy();
});
