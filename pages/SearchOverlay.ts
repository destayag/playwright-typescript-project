import { Page, expect, Locator } from "@playwright/test";

export class SearchOverlay {
  constructor(private readonly page: Page) {}

  private root(): Locator {
    return this.page.locator("#search");
  }

  private searchInput(): Locator {
    return this.root().locator("input[type='search'], input[type='text'], input").first();
  }

  async assertOpen(): Promise<this> {
    await expect(this.root()).toBeVisible();
    await expect(this.searchInput()).toBeVisible();
    return this;
  }

  async typeQuery(query: string): Promise<this> {
    await this.searchInput().fill(query);
    return this;
  }

  async assertNoResults(): Promise<this> {
    await expect(this.root().getByText(/no results found/i)).toBeVisible();
    return this;
  }

  async assertHasAnyResult(): Promise<this> {
    const actions = this.root().getByRole("button", { name: /play now|demo/i });
    await expect(actions.first()).toBeVisible();
    return this;
  }

  async openFirstResultPlayNow(): Promise<this> {
    await this.root().getByRole("button", { name: /play now/i }).first().click({ force: true });
    return this;
  }

  async openFirstResultDemo(): Promise<this> {
    await this.root().getByRole("button", { name: /^demo$/i }).first().click({ force: true });
    return this;
  }
}
