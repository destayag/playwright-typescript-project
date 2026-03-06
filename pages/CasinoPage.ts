import { Page, expect } from "@playwright/test";

export class CasinoPage {
  constructor(private readonly page: Page) {}

  async visit(): Promise<this> {
    await this.page.goto("/casino");
    await expect(this.page).toHaveURL(/\/casino/);
    return this;
  }

  async openSearch(): Promise<this> {
    const byRole = this.page.getByRole("button", { name: /search/i });
    if (await byRole.count()) {
      await byRole.first().click();
      return this;
    }

    const byTestId = this.page.getByTestId("btn-icon");
    if (await byTestId.count()) {
      await byTestId.first().click({ force: true });
      return this;
    }

    await this.page.locator("[data-testid='btn-icon']:visible").first().click({ force: true });
    return this;
  }
}
