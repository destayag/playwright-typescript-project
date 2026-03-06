import { test, expect } from "../fixtures/baseTest";
import { CasinoPage } from "../../pages/CasinoPage";
import { SearchOverlay } from "../../pages/SearchOverlay";

test.describe("Casino Search & Game Launch", () => {
  test("CAS-001 @smoke @regression Open casino lobby", async ({ page }) => {
    const casino = new CasinoPage(page);
    await casino.visit();
    await expect(page.getByText(/lobby/i)).toBeVisible();
  });

  test("CAS-002 Open search overlay", async ({ page }) => {
    const casino = new CasinoPage(page);
    const search = new SearchOverlay(page);

    await casino.visit();
    await casino.openSearch();
    await search.assertOpen();
  });

  test("CAS-003 @regression No results scenario shows empty state", async ({ page, data }) => {
    const casino = new CasinoPage(page);
    const search = new SearchOverlay(page);

    await casino.visit();
    await casino.openSearch();
    await search.assertOpen();

    await search.typeQuery(data.casino.negativeQuery);
    await search.assertNoResults();
  });

  test("CAS-004 @regression Generic search returns results", async ({ page, data }) => {
    const casino = new CasinoPage(page);
    const search = new SearchOverlay(page);

    await casino.visit();
    await casino.openSearch();
    await search.assertOpen();

    await search.typeQuery(data.casino.genericQuery);
    await search.assertHasAnyResult();
  });

  test("CAS-005/006 @smoke @regression Search Sweet Bonanza and open from results", async ({ page, data }) => {
    const casino = new CasinoPage(page);
    const search = new SearchOverlay(page);

    await casino.visit();
    await casino.openSearch();
    await search.assertOpen();

    await search.typeQuery(data.casino.gameName);

    const playNow = page.getByRole("button", { name: /play now/i }).first();
    const demo = page.getByRole("button", { name: /^demo$/i }).first();

    if (await playNow.isVisible({ timeout: 2000 }).catch(() => false)) {
      await playNow.click({ force: true });
    } else if (await demo.isVisible({ timeout: 2000 }).catch(() => false)) {
      await demo.click({ force: true });
    } else {
      await page.getByText(data.casino.gameName, { exact: false }).first().click({ force: true });
    }

    // Best-effort running checks
    await expect(page.locator("iframe, canvas").first()).toBeAttached();
  });
});
