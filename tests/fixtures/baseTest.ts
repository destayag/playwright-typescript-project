import { test as base, expect, Page } from "@playwright/test";
import testData from "../../fixtures/testData.json";
import { closeOverlaysIfPresent } from "../../utils/overlays";

type Fixtures = {
  data: typeof testData;
};

export const test = base.extend<Fixtures>({
  data: async ({}, use) => {
    await use(testData);
  }
});

export { expect, Page };

test.beforeEach(async ({ page }) => {
  // Best-effort: handle consent overlays similar to Cypress CLOSE_OVERLAYS
  const close = String(process.env.CLOSE_OVERLAYS || "").toLowerCase() === "true";
  if (close) {
    await closeOverlaysIfPresent(page);
  }
});
