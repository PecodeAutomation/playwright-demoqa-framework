import { test } from "../../../fixtures/AppFixtures";
import { UserDataFactory } from "../../../fixtures/UserDataFactory";

test.describe("Textbox Functionality", () => {
  const testData = {
    validUser: UserDataFactory.getRandomUser(),
  };

  test.beforeEach(async ({ app }) => {
    await app.elementsNavigationService.openTextBox();
    await app.textBoxPage.verifyBaseComponents();
  });

  test.describe("Mobile Specific Tests", () => {
    test("Submit form on mobile device", async ({ app, isMobile }) => {
      test.skip(!isMobile, "This is mobile-only test");

      const formData = {
        fullName: `${testData.validUser.firstName} ${testData.validUser.lastName}`,
        email: testData.validUser.email,
        currentAddress: testData.validUser.address!,
        permanentAddress: testData.validUser.address!,
      };

      await app.textBoxPage.verifyMobileLayout();
      await app.textBoxPage.formComponent.fillForm(formData);
      await app.textBoxPage.submitFormOnMobile();
      await app.textBoxPage.verifyData(formData);
    });
  });
});
