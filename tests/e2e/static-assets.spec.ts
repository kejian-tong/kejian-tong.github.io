import { expect, test } from "@playwright/test";
import { readFileSync } from "node:fs";
import { join } from "node:path";

// These URLs were published before the portfolio refresh. Keep them available.
const legacyUrls = readFileSync("tests/fixtures/legacy-public-assets.txt", "utf8")
  .split(/\r?\n/)
  .filter(Boolean);

test("legacy public assets are included in the static export", () => {
  expect(legacyUrls).toHaveLength(120);
  for (const url of legacyUrls) {
    const source = readFileSync(join("public", url.slice(1)));
    const exported = readFileSync(join("out", url.slice(1)));
    expect(exported.equals(source), url).toBeTruthy();
  }
});

test("legacy asset URLs remain available in the static preview", async ({ request }) => {
  test.setTimeout(60000);
  for (const url of legacyUrls) {
    const response = await request.get(url);
    expect(response.status(), url).toBe(200);
    expect((await response.body()).equals(readFileSync(join("public", url.slice(1)))), url)
      .toBeTruthy();
  }
});
