import { Page, expect, Locator } from "@playwright/test";

export class RegistrationWizard {
  constructor(private readonly page: Page) {}

  /**
   * Scope everything to the signup dialog to avoid accidental matches elsewhere.
   * Anchor on the "WELCOME TO SPINBET" heading that exists inside the wizard.
   */
  private wizardHeading = this.page.getByText(/welcome to spinbet/i).first();
  private dialog = this.page.locator("[role='dialog'], .modal, .overlay").filter({ has: this.wizardHeading }).first();

  private withinDialog(): Locator {
    return this.dialog;
  }

  async assertWizardOpen(): Promise<this> {
    await expect(this.wizardHeading).toBeVisible();
    await expect(this.dialog).toBeVisible();
    return this;
  }

  async assertStep(stepLabel: string): Promise<this> {
    await this.assertWizardOpen();
    await expect(this.withinDialog().getByText(stepLabel, { exact: false })).toBeVisible();
    return this;
  }

  async assertPhone(phoneLabel: string): Promise<this> {
    await this.assertWizardOpen();
    await expect(this.withinDialog().getByText(phoneLabel, { exact: false })).toBeVisible();
    return this;
  }

  async clickNext(): Promise<this> {
    await this.withinDialog().getByRole("button", { name: /^next$/i }).click();
    return this;
  }

  async clickBack(): Promise<this> {
    await this.withinDialog().locator('div[data-testid="back-button-id"]').click();
    return this;
  }

  async clickClose(): Promise<this> {
    await this.withinDialog().locator('button[data-testid="close-button-id"]').click();
    return this;
  }

  async assertFieldError(errorMessage: string): Promise<this> {
    await expect(this.withinDialog().getByText(errorMessage, { exact: false })).toBeVisible();
    return this;
  }

  private usernameInput(): Locator {
    return this.withinDialog().locator('input[id^="username"]').first();
  }
  private emailInput(): Locator {
    return this.withinDialog().locator('input[id^="email"]').first();
  }
  private passwordInput(): Locator {
    return this.withinDialog().locator('input[id^="password"]').first();
  }
  private phoneInput(): Locator {
    return this.withinDialog().locator('input[data-testid="phone_number"]').first();
  }
  private referralInput(): Locator {
    return this.withinDialog().locator('input[id^="referral_code"]').first();
  }

  async fillAccountDetails(opts: {
    username: string;
    email: string;
    password: string;
    phone: string;
    referralCode?: string;
  }): Promise<this> {
    await this.usernameInput().fill(opts.username);
    await this.emailInput().fill(opts.email);
    await this.passwordInput().fill(opts.password);
    await this.phoneInput().fill(opts.phone);

    if (opts.referralCode) {
      await this.referralInput().fill(opts.referralCode);
    }
    return this;
  }

  private termsCheckbox(): Locator {
    return this.withinDialog()
      .getByText(/i agree and understand the/i)
      .locator("..")
      .locator("input[type='checkbox']");
  }

  private updatesCheckbox(): Locator {
    return this.withinDialog()
      .getByText(/get exclusive updates/i)
      .locator("..")
      .locator("input[type='checkbox']");
  }

  async acceptTerms(): Promise<this> {
    await this.termsCheckbox().check({ force: true });
    return this;
  }

  async uncheckTerms(): Promise<this> {
    await this.termsCheckbox().uncheck({ force: true });
    return this;
  }

  async toggleExclusiveUpdates(on: boolean): Promise<this> {
    if (on) await this.updatesCheckbox().check({ force: true });
    else await this.updatesCheckbox().uncheck({ force: true });
    return this;
  }

  async clickNoBonus(): Promise<this> {
    await this.withinDialog().getByRole("button", { name: /i don't want a bonus/i }).click({ force: true });
    return this;
  }

  async fillPersonalInfo(opts: { firstName: string; lastName: string; dob: string }): Promise<this> {
    await this.withinDialog().locator('input[id="first_name"]').first().fill(opts.firstName);
    await this.withinDialog().locator('input[id="last_name"]').first().fill(opts.lastName);
    await this.withinDialog().locator('input[id^="birthday"]').first().fill(opts.dob);
    return this;
  }

  async assertAddressDisplayed(): Promise<this> {
    await this.withinDialog().locator('input[id="address"]').click();
    await expect(this.withinDialog().locator('div[id="state_id"]')).toBeVisible();
    return this;
  }

  async fillAddress(opts: { address: string; city: string; region: string; zip: string }): Promise<this> {
    await this.withinDialog().locator('input[id="address"]').first().fill(opts.address);
    await this.withinDialog().locator('input[id="city_name"]').first().fill(opts.city);
    await this.withinDialog().locator('input[id="post_code"]').first().fill(opts.zip);

    await this.withinDialog().locator('div[id="state_id"]').click();
    await this.withinDialog().getByText(opts.region, { exact: false }).click();

    return this;
  }

  async assertPaymentMethodsVisible(): Promise<this> {
    await expect(this.withinDialog().getByText(/payment/i, { exact: false })).toBeVisible();
    return this;
  }

  async clickClaimBonus(): Promise<this> {
    await this.withinDialog().getByRole("button", { name: /claim your bonus/i }).click({ force: true });
    return this;
  }
}
