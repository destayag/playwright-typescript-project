import { Page } from "@playwright/test";

/**
 * Best-effort cookie/consent/marketing overlays close.
 * Mirrors Cypress command closeOverlaysIfPresent.
 */
export async function closeOverlaysIfPresent(page: Page): Promise<void> {
  const candidates = [
    page.getByRole("button", { name: /^accept$/i }),
    page.getByRole("button", { name: /i agree/i }),
    page.getByRole("button", { name: /got it/i }),
    page.getByRole("button", { name: /^ok$/i })
  ];

  for (const btn of candidates) {
    try {
      if (await btn.first().isVisible({ timeout: 500 })) {
        await btn.first().click({ trial: false });
        break;
      }
    } catch {
      // ignore
    }
  }
}
