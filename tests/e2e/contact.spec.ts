import { expect, test } from "@playwright/test";

test("failed contact delivery preserves the draft and offers email recovery", async ({ page }) => {
  let intercepted = false;
  await page.route("https://api.emailjs.com/**", async (route) => {
    intercepted = true;
    await route.fulfill({ status: 503, body: "Service unavailable" });
  });
  await page.goto("/");
  await page.getByLabel("Your email").fill("visitor@example.com");
  await page.getByLabel("Name", { exact: true }).fill("Visitor");
  await page.getByLabel("Title", { exact: true }).fill("Hello & thanks");
  await page.getByLabel("Message", { exact: true }).fill("A sample message.");
  await page.getByRole("button", { name: "Send message" }).click();

  if (process.env.EXPECT_EMAILJS_TEST === "true") {
    await expect.poll(() => intercepted).toBeTruthy();
  }
  if (intercepted) {
    await expect(page.getByRole("alert").filter({ hasText: "could not be sent" })).toBeVisible();
  }
  const link = page.getByRole("link", { name: "Open email draft" });
  await expect(link).toBeVisible();
  const href = await link.getAttribute("href");
  expect(href).toContain("subject=Hello%20%26%20thanks");
  expect(href).toContain("A%20sample%20message.");
  await expect(page.getByLabel("Message", { exact: true })).toHaveValue("A sample message.");
});
