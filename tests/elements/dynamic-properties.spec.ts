import { test } from "../../fixtures/AppFixtures";

test.describe("Dynamic Properties Functionality", () => {
  test.beforeEach(async ({ app }) => {
    await app.elementsNavigationService.openDynamicPropertiesPage();
    await app.dynamicPropertiesPage.verifyBaseComponents();
  });

  test("Button becomes enabled after 5 seconds", async ({ app }) => {
    await app.dynamicPropertiesPage.verifyButtonBecomesEnabled();
  });

  test("Button color changes", async ({ app }) => {
    await app.dynamicPropertiesPage.verifyButtonColorChange();
  });

  test("Button appears after 5 seconds", async ({ app }) => {
    await app.dynamicPropertiesPage.verifyButtonAppears();
  });
});
