import { test } from "../../fixtures/AppFixtures";

test.describe("Buttons Functionality", () => {
  test.beforeEach(async ({ app }) => {
    await app.elementsNavigationService.openButtons();
    await app.buttonsPage.verifyBaseComponents();
  });

  test("Double Click Button", async ({ app }) => {
    await app.buttonsPage.doubleClickButtonAction();
    await app.buttonsPage.verifyDoubleClick();
  });

  test("Right Click Button", async ({ app }) => {
    await app.buttonsPage.rightClickButtonAction();
    await app.buttonsPage.verifyRightClick();
  });

  test("Simple Click Button", async ({ app }) => {
    await app.buttonsPage.simpleClickButtonAction();
    await app.buttonsPage.verifyDynamicClick();
  });

  test("All buttons in one flow", async ({ app }) => {
    await app.buttonsPage.doubleClickButtonAction();
    await app.buttonsPage.rightClickButtonAction();
    await app.buttonsPage.simpleClickButtonAction();
    await app.buttonsPage.verifyAllButtonsActions();
  });
});
