import { test, expect } from "../fixtures/baseTest";
import { HomePage } from "../../pages/HomePage";
import { RegistrationWizard } from "../../pages/RegistrationWizard";
import { randomEmail, randomPhone, randomUsername } from "../../utils/random";

test.describe("Registration Wizard — Sign Up → Claim Your Bonus (Fixed Email)", () => {
  test("REG-001 @smoke @regression Open registration wizard from home", async ({ page }) => {
    const home = new HomePage(page);
    const wizard = new RegistrationWizard(page);

    await home.visit();
    await home.clickSignUp();
    await wizard.assertStep("Account Details");
  });

  test("REG-002 @smoke @regression Complete Account Details step successfully", async ({ page, data }) => {
    const home = new HomePage(page);
    const wizard = new RegistrationWizard(page);

    const userData = {
      userPhone: randomPhone(),
      userEmail: randomEmail(),
      userName: randomUsername()
    };

    await home.visit();
    await home.clickSignUp();
    await wizard.assertStep("Account Details");
    await wizard.assertPhone("+64");

    await wizard.fillAccountDetails({
      username: userData.userName,
      email: userData.userEmail,
      password: data.user.password,
      phone: userData.userPhone
    });
    await wizard.clickNext();

    await wizard.assertStep("Bonus Selection");
  });

  test("REG-004 @regression Email format validation", async ({ page, data }) => {
    const home = new HomePage(page);
    const wizard = new RegistrationWizard(page);

    const userData = {
      userPhone: randomPhone(),
      userName: randomUsername()
    };

    await home.visit();
    await home.clickSignUp();
    await wizard.assertStep("Account Details");

    await wizard.fillAccountDetails({
      username: userData.userName,
      email: "user@",
      password: data.user.password,
      phone: userData.userPhone
    });
    await wizard.clickNext();

    await wizard.assertStep("Account Details");
    await expect(page.locator("body")).toContainText(/Email/i);
  });

  test("REG-005 @regression Password minimum length validation", async ({ page }) => {
    const home = new HomePage(page);
    const wizard = new RegistrationWizard(page);

    const userData = {
      userPhone: randomPhone(),
      userEmail: randomEmail(),
      userName: randomUsername()
    };

    await home.visit();
    await home.clickSignUp();
    await wizard.assertStep("Account Details");

    await wizard.fillAccountDetails({
      username: userData.userName,
      email: userData.userEmail,
      password: "12345",
      phone: userData.userPhone
    });
    await wizard.clickNext();

    await wizard.assertStep("Account Details");
    await expect(page.locator("body")).toContainText(/Password/i);
  });

  test("REG-006 @regression Mobile phone validation (non-numeric / too short)", async ({ page, data }) => {
    const home = new HomePage(page);
    const wizard = new RegistrationWizard(page);

    const userData = {
      userEmail: randomEmail(),
      userName: randomUsername()
    };

    await home.visit();
    await home.clickSignUp();
    await wizard.assertStep("Account Details");

    await wizard.fillAccountDetails({
      username: userData.userName,
      email: userData.userEmail,
      password: data.user.password,
      phone: "abc"
    });
    await wizard.clickNext();

    await wizard.assertStep("Account Details");
    await expect(page.locator("body")).toContainText(/Phone|Mobile/);
  });

  test("REG-007 @smoke @regression Bonus selection requires Terms acceptance", async ({ page, data }) => {
    const home = new HomePage(page);
    const wizard = new RegistrationWizard(page);

    const userData = {
      userPhone: randomPhone(),
      userEmail: randomEmail(),
      userName: randomUsername()
    };

    // goToBonusSelection
    await home.visit();
    await home.clickSignUp();
    await wizard.assertStep("Account Details");
    await wizard.assertPhone("+64");
    await wizard.fillAccountDetails({
      username: userData.userName,
      email: userData.userEmail,
      password: data.user.password,
      phone: userData.userPhone
    });
    await wizard.clickNext();
    await wizard.assertStep("Bonus Selection");

    await wizard.uncheckTerms();
    await wizard.clickNext();

    await wizard.assertStep("Bonus Selection");
    await expect(page.locator("body")).toContainText(/Terms/i);
  });

  test("REG-008 @smoke @regression Bonus selection proceeds when Terms accepted", async ({ page, data }) => {
    const home = new HomePage(page);
    const wizard = new RegistrationWizard(page);

    const userData = {
      userPhone: randomPhone(),
      userEmail: randomEmail(),
      userName: randomUsername()
    };

    // goToBonusSelection
    await home.visit();
    await home.clickSignUp();
    await wizard.assertStep("Account Details");
    await wizard.assertPhone("+64");
    await wizard.fillAccountDetails({
      username: userData.userName,
      email: userData.userEmail,
      password: data.user.password,
      phone: userData.userPhone
    });
    await wizard.clickNext();
    await wizard.assertStep("Bonus Selection");

    await wizard.acceptTerms();
    await wizard.toggleExclusiveUpdates(true);
    await wizard.clickNext();

    await wizard.assertStep("Personal Information");
  });

  test("REG-009 @regression Promo Code is optional", async ({ page, data }) => {
    const home = new HomePage(page);
    const wizard = new RegistrationWizard(page);

    const userData = {
      userPhone: randomPhone(),
      userEmail: randomEmail(),
      userName: randomUsername()
    };

    // goToBonusSelection
    await home.visit();
    await home.clickSignUp();
    await wizard.assertStep("Account Details");
    await wizard.assertPhone("+64");
    await wizard.fillAccountDetails({
      username: userData.userName,
      email: userData.userEmail,
      password: data.user.password,
      phone: userData.userPhone
    });
    await wizard.clickNext();
    await wizard.assertStep("Bonus Selection");

    await wizard.acceptTerms();
    await wizard.clickNext();

    await wizard.assertStep("Personal Information");
  });

  test("REG-010 @regression I don't want a bonus option works", async ({ page, data }) => {
    const home = new HomePage(page);
    const wizard = new RegistrationWizard(page);

    const userData = {
      userPhone: randomPhone(),
      userEmail: randomEmail(),
      userName: randomUsername()
    };

    // goToBonusSelection
    await home.visit();
    await home.clickSignUp();
    await wizard.assertStep("Account Details");
    await wizard.assertPhone("+64");
    await wizard.fillAccountDetails({
      username: userData.userName,
      email: userData.userEmail,
      password: data.user.password,
      phone: userData.userPhone
    });
    await wizard.clickNext();
    await wizard.assertStep("Bonus Selection");

    await wizard.clickNoBonus();
    await wizard.acceptTerms();
    await wizard.clickNext();

    await wizard.assertStep("Personal Information");
  });

  test("REG-011 @smoke @regression Personal Information required validation", async ({ page, data }) => {
    const home = new HomePage(page);
    const wizard = new RegistrationWizard(page);

    const userData = {
      userPhone: randomPhone(),
      userEmail: randomEmail(),
      userName: randomUsername()
    };

    // goToPersonalInformation
    await home.visit();
    await home.clickSignUp();
    await wizard.assertStep("Account Details");
    await wizard.fillAccountDetails({
      username: userData.userName,
      email: userData.userEmail,
      password: data.user.password,
      phone: userData.userPhone
    });
    await wizard.clickNext();
    await wizard.assertStep("Bonus Selection");
    await wizard.acceptTerms();
    await wizard.clickNext();
    await wizard.assertStep("Personal Information");

    await wizard.fillPersonalInfo({
      firstName: " ",
      lastName: data.user.lastName,
      dob: data.user.dob
    });
    await wizard.clickNext();

    await wizard.assertStep("Personal Information");
    await expect(page.locator("body")).toContainText(/First name|required/i);
  });

  test("REG-012 @smoke @regression Complete Personal Information successfully", async ({ page, data }) => {
    const home = new HomePage(page);
    const wizard = new RegistrationWizard(page);

    const userData = {
      userPhone: randomPhone(),
      userEmail: randomEmail(),
      userName: randomUsername()
    };

    // goToPersonalInformation
    await home.visit();
    await home.clickSignUp();
    await wizard.assertStep("Account Details");
    await wizard.fillAccountDetails({
      username: userData.userName,
      email: userData.userEmail,
      password: data.user.password,
      phone: userData.userPhone
    });
    await wizard.clickNext();
    await wizard.assertStep("Bonus Selection");
    await wizard.acceptTerms();
    await wizard.clickNext();
    await wizard.assertStep("Personal Information");

    await wizard.fillPersonalInfo({
      firstName: data.user.firstName,
      lastName: data.user.lastName,
      dob: data.user.dob
    });
    await wizard.clickNext();

    await wizard.assertStep("Address Details");
  });

  test("REG-013 @regression DOB format validation (invalid format)", async ({ page, data }) => {
    const home = new HomePage(page);
    const wizard = new RegistrationWizard(page);

    const userData = {
      userPhone: randomPhone(),
      userEmail: randomEmail(),
      userName: randomUsername()
    };

    // goToPersonalInformation
    await home.visit();
    await home.clickSignUp();
    await wizard.fillAccountDetails({
      username: userData.userName,
      email: userData.userEmail,
      password: data.user.password,
      phone: userData.userPhone
    });
    await wizard.clickNext();
    await wizard.assertStep("Bonus Selection");
    await wizard.acceptTerms();
    await wizard.clickNext();
    await wizard.assertStep("Personal Information");

    await wizard.fillPersonalInfo({
      firstName: data.user.firstName,
      lastName: data.user.lastName,
      dob: "1990/01/01"
    });
    await wizard.clickNext();

    await wizard.assertStep("Personal Information");
    await wizard.assertFieldError("Invalid date value.");
  });

  test("REG-014 @regression Address Details required validation", async ({ page, data }) => {
    const home = new HomePage(page);
    const wizard = new RegistrationWizard(page);

    const userData = {
      userPhone: randomPhone(),
      userEmail: randomEmail(),
      userName: randomUsername()
    };

    // goToAddressDetails
    await home.visit();
    await home.clickSignUp();
    await wizard.fillAccountDetails({
      username: userData.userName,
      email: userData.userEmail,
      password: data.user.password,
      phone: userData.userPhone
    });
    await wizard.clickNext();
    await wizard.assertStep("Bonus Selection");
    await wizard.acceptTerms();
    await wizard.clickNext();
    await wizard.assertStep("Personal Information");
    await wizard.fillPersonalInfo({
      firstName: data.user.firstName,
      lastName: data.user.lastName,
      dob: data.user.dob
    });
    await wizard.clickNext();
    await wizard.assertStep("Address Details");
    await wizard.assertAddressDisplayed();

    await wizard.clickNext();
    await wizard.assertStep("Address Details");
    await wizard.assertFieldError("Address cannot be empty");
  });

  test("REG-015 @smoke @regression Complete Address Details successfully", async ({ page, data }) => {
    const home = new HomePage(page);
    const wizard = new RegistrationWizard(page);

    const userData = {
      userPhone: randomPhone(),
      userEmail: randomEmail(),
      userName: randomUsername()
    };

    // goToAddressDetails
    await home.visit();
    await home.clickSignUp();
    await wizard.fillAccountDetails({
      username: userData.userName,
      email: userData.userEmail,
      password: data.user.password,
      phone: userData.userPhone
    });
    await wizard.clickNext();
    await wizard.assertStep("Bonus Selection");
    await wizard.acceptTerms();
    await wizard.clickNext();
    await wizard.assertStep("Personal Information");
    await wizard.fillPersonalInfo({
      firstName: data.user.firstName,
      lastName: data.user.lastName,
      dob: data.user.dob
    });
    await wizard.clickNext();
    await wizard.assertStep("Address Details");

    await wizard.fillAddress({
      address: data.user.address,
      city: data.user.city,
      region: data.user.region,
      zip: data.user.zip
    });
    await wizard.clickNext();

    await wizard.assertStep("Payment Information");
  });

  test("REG-016 @smoke @regression Payment Information step renders payment methods", async ({ page, data }) => {
    const home = new HomePage(page);
    const wizard = new RegistrationWizard(page);

    const userData = {
      userPhone: randomPhone(),
      userEmail: randomEmail(),
      userName: randomUsername()
    };

    // goToPaymentInformation
    await home.visit();
    await home.clickSignUp();
    await wizard.fillAccountDetails({
      username: userData.userName,
      email: userData.userEmail,
      password: data.user.password,
      phone: userData.userPhone
    });
    await wizard.clickNext();
    await wizard.acceptTerms();
    await wizard.clickNext();
    await wizard.fillPersonalInfo({
      firstName: data.user.firstName,
      lastName: data.user.lastName,
      dob: data.user.dob
    });
    await wizard.clickNext();
    await wizard.assertAddressDisplayed();
    await wizard.fillAddress({
      address: data.user.address,
      city: data.user.city,
      region: data.user.region,
      zip: data.user.zip
    });
    await wizard.clickNext();

    await wizard.assertStep("Payment Information");
    await wizard.assertPaymentMethodsVisible();
  });

  test("REG-017 @smoke @regression Continue to Claim Your Bonus (end-to-end wizard)", async ({ page, data }) => {
    const home = new HomePage(page);
    const wizard = new RegistrationWizard(page);

    const userData = {
      userPhone: randomPhone(),
      userEmail: randomEmail(),
      userName: randomUsername()
    };

    // goToPaymentInformation
    await home.visit();
    await home.clickSignUp();
    await wizard.fillAccountDetails({
      username: userData.userName,
      email: userData.userEmail,
      password: data.user.password,
      phone: userData.userPhone
    });
    await wizard.clickNext();
    await wizard.acceptTerms();
    await wizard.clickNext();
    await wizard.fillPersonalInfo({
      firstName: data.user.firstName,
      lastName: data.user.lastName,
      dob: data.user.dob
    });
    await wizard.clickNext();
    await wizard.assertAddressDisplayed();
    await wizard.fillAddress({
      address: data.user.address,
      city: data.user.city,
      region: data.user.region,
      zip: data.user.zip
    });
    await wizard.clickNext();

    await wizard.assertStep("Show More Payments");
  });

  test("REG-018 @regression Back button returns to previous step", async ({ page, data }) => {
    const home = new HomePage(page);
    const wizard = new RegistrationWizard(page);

    const userData = {
      userPhone: randomPhone(),
      userEmail: randomEmail(),
      userName: randomUsername()
    };

    // goToAddressDetails
    await home.visit();
    await home.clickSignUp();
    await wizard.fillAccountDetails({
      username: userData.userName,
      email: userData.userEmail,
      password: data.user.password,
      phone: userData.userPhone
    });
    await wizard.clickNext();
    await wizard.acceptTerms();
    await wizard.clickNext();
    await wizard.fillPersonalInfo({
      firstName: data.user.firstName,
      lastName: data.user.lastName,
      dob: data.user.dob
    });
    await wizard.clickNext();
    await wizard.assertStep("Address Details");

    await wizard.clickBack();
    await wizard.assertStep("Personal Information");
  });

  test("REG-019 @regression Close wizard (X) works safely", async ({ page }) => {
    const home = new HomePage(page);
    const wizard = new RegistrationWizard(page);

    await home.visit();
    await home.clickSignUp();
    await wizard.assertWizardOpen();
    await wizard.clickClose();

    await expect(page.getByText(/welcome to spinbet/i)).not.toBeVisible();
    await expect(page.getByRole("button", { name: /sign up/i })).toBeVisible();
  });

  test("REG-020 @regression Refresh behavior after reaching later steps", async ({ page, data }) => {
    const home = new HomePage(page);
    const wizard = new RegistrationWizard(page);

    const userData = {
      userPhone: randomPhone(),
      userEmail: randomEmail(),
      userName: randomUsername()
    };

    // goToPersonalInformation
    await home.visit();
    await home.clickSignUp();
    await wizard.fillAccountDetails({
      username: userData.userName,
      email: userData.userEmail,
      password: data.user.password,
      phone: userData.userPhone
    });
    await wizard.clickNext();
    await wizard.acceptTerms();
    await wizard.clickNext();
    await wizard.assertStep("Personal Information");

    await page.reload();
    await expect(page.locator("body")).toBeVisible();
    await expect(page.getByText(/welcome to spinbet/i)).toBeVisible();
  });
});
