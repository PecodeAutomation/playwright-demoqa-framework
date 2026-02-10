import { test } from "../../fixtures/AppFixtures";
import { UserDataFactory } from "../../fixtures/UserDataFactory";

test.describe("Textbox Functionality", () => {
  test.beforeEach(async ({ app }) => {
    await app.elementsNavigationService.openTextBox();
    await app.textBoxPage.verifyBaseComponents();
  });

  test("Positive: Submit with positive data", async ({ app }) => {
    const validUser = UserDataFactory.getRandomUser();
    const formData = {
      fullName: `${validUser.firstName} ${validUser.lastName}`,
      email: validUser.email,
      currentAddress: validUser.address!,
      permanentAddress: validUser.address!,
    };

    await app.textBoxPage.formComponent.fillFullName(formData.fullName);
    await app.textBoxPage.formComponent.fillEmail(formData.email);
    await app.textBoxPage.formComponent.fillCurrentAddress(formData.currentAddress);
    await app.textBoxPage.formComponent.fillPermanentAddress(formData.permanentAddress);
    await app.textBoxPage.formComponent.clickSubmit();
    await app.textBoxPage.verifyData(formData);
  });

  test("Negative: Submit with invalid email", async ({ app }) => {
    const invalidUser = UserDataFactory.getInvalidUser();

    await app.textBoxPage.formComponent.fillEmail(invalidUser.email);
    await app.textBoxPage.formComponent.clickSubmit();
    await app.textBoxPage.formComponent.verifyEmailError();
  });

  //XXX: Skipped due to validation implementation missing
  test.skip("Negative: Submit empty form", async ({ app }) => {
    await app.textBoxPage.formComponent.clickSubmit();
    await app.textBoxPage.formComponent.expectFieldsHighlighted();
  });

  test("Boundary: Maximum length for fields", async ({ app }) => {
    const allowedLengthString = "A".repeat(1000);
    const formData = {
      fullName: allowedLengthString,
      email: allowedLengthString.slice(0, -9) + "@test.com",
      currentAddress: allowedLengthString,
      permanentAddress: allowedLengthString,
    };

    await app.textBoxPage.formComponent.fillFullName(formData.fullName);
    await app.textBoxPage.formComponent.fillEmail(formData.email);
    await app.textBoxPage.formComponent.fillCurrentAddress(formData.currentAddress);
    await app.textBoxPage.formComponent.fillPermanentAddress(formData.permanentAddress);
    await app.textBoxPage.formComponent.clickSubmit();
    await app.textBoxPage.verifyData(formData);
  });
});
