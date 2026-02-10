import { test } from "../../fixtures/AppFixtures";
import { SelectMenu } from "../../types/widgets";

test.describe("Select Menu Functionality", () => {
  test.beforeEach(async ({ app }) => {
    await app.widgetsNavigationService.openSelectMenu();
    await app.selectMenuPage.verifyBaseComponents();
  });

  test("Should select standard option", async ({ app }) => {
    await app.selectMenuPage.selectStandardOption(SelectMenu.STANDARD_BLUE);
    await app.selectMenuPage.verifyStandardSelection(SelectMenu.STANDARD_BLUE);
  });

  test("Should select multiple options", async ({ app }) => {
    await app.selectMenuPage.selectMultipleOptions([
      SelectMenu.MULTI_VOLVO,
      SelectMenu.MULTI_AUDI,
    ]);
    await app.selectMenuPage.verifyMultiSelection([
      SelectMenu.MULTI_VOLVO,
      SelectMenu.MULTI_AUDI,
    ]);
  });

  test("Should search and select custom option", async ({ app }) => {
    await app.selectMenuPage.openCustomSelect();
    await app.selectMenuPage.searchAndSelectOption("Prof", SelectMenu.CUSTOM_PROF);
    await app.selectMenuPage.verifyCustomSelection(SelectMenu.CUSTOM_PROF);
  });

  test("Should handle all select types", async ({ app }) => {
    await app.selectMenuPage.selectStandardOption(SelectMenu.STANDARD_GREEN);
    await app.selectMenuPage.selectMultipleOptions([
      SelectMenu.MULTI_SAAB,
      SelectMenu.MULTI_OPEL,
    ]);
    await app.selectMenuPage.openCustomSelect();
    await app.selectMenuPage.searchAndSelectOption("Dr", SelectMenu.CUSTOM_DR);

    await app.selectMenuPage.verifyStandardSelection(SelectMenu.STANDARD_GREEN);
    await app.selectMenuPage.verifyMultiSelection([
      SelectMenu.MULTI_SAAB,
      SelectMenu.MULTI_OPEL,
    ]);
    await app.selectMenuPage.verifyCustomSelection(SelectMenu.CUSTOM_DR);
  });
});
