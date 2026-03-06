import { Page, expect } from "@playwright/test";

export class HomePage {
  constructor(private readonly page: Page) {}

  async visit(): Promise<this> {
    // Cypress used "en-nz/". With baseURL set to .../en-nz/ we can use "/".
    await this.page.goto("/");
    await expect(this.page).toHaveURL(/\/en-nz\/?$/);
    return this;
  }

  async clickSignUp(): Promise<this> {
    await this.page.getByRole("button", { name: /sign up/i }).click();
    return this;
  }
}
