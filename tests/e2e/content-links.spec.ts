import { expect, test } from "@playwright/test";

test("profile and project sources are reachable from the homepage", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "View full profile" }).click();
  await expect(page).toHaveURL(/\/kejian-tong$/);
  await expect(page.getByRole("link", { name: "ORCID" })).toHaveAttribute("href", /orcid\.org/);
  await page.goto("/");
  const card = page.locator("article").filter({ hasText: "Scalable Distributed Service for Twinder" });
  await expect(card.getByRole("link", { name: "Source on GitHub" })).toHaveAttribute("href", /github\.com/);
  await card.getByRole("link", { name: "Case study" }).click();
  await expect(page).toHaveURL(/\/projects\/twinder$/);
  await expect(page.getByRole("article").getByRole("link", { name: "Source on GitHub" }))
    .toHaveAttribute("href", /github\.com/);
});

test("portfolio pages do not offer resume links", async ({ page }) => {
  for (const path of ["/", "/kejian-tong", "/projects/twinder"]) {
    await page.goto(path);
    await expect(page.getByRole("link", { name: /resume|curriculum vitae|\bCV\b/i })).toHaveCount(0);
  }
});
