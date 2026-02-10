import { COLORS } from "../../constants/common";
import { test } from "../../fixtures/AppFixtures";
import { AutoComplete } from "../../types/widgets";

test.describe("Auto Complete Functionality", () => {
  test.beforeEach(async ({ app }) => {
    await app.widgetsNavigationService.openAutoComplete();
    await app.autoCompletePage.verifyBaseComponents();
  });

  test("Verify single color selection", async ({ app }) => {
    await app.autoCompletePage.typeSingleColor(COLORS.red);
    await app.autoCompletePage.verifySingleColor(COLORS.red);
  });

  test("Verify multiple color selection", async ({ app }) => {
    const colors = [COLORS.red, COLORS.green, COLORS.blue];

    await app.autoCompletePage.typeMultipleColors(colors);
    await app.autoCompletePage.verifyMultipleColors(colors);
  });

  test("Verify color removal from multiple selection", async ({ app }) => {
    const colors = [COLORS.red, COLORS.green, COLORS.blue];

    await app.autoCompletePage.typeMultipleColors(colors);
    await app.autoCompletePage.removeMultipleColor(AutoComplete.FIRST_ELEMENT);
    await app.autoCompletePage.verifyMultipleColors([COLORS.red, COLORS.blue]);
  });

  test("Verify clearing all colors from multiple selection", async ({ app }) => {
    const colors = [COLORS.red, COLORS.green, COLORS.blue];

    await app.autoCompletePage.typeMultipleColors(colors);
    await app.autoCompletePage.clearMultipleInput();
    await app.autoCompletePage.verifyMultipleColors([]);
  });

  test("Verify suggestions appear when typing", async ({ app }) => {
    await app.autoCompletePage.typeSingleColor("re");
    await app.autoCompletePage.verifySingleColor(COLORS.red);
  });
});
