import { test } from "../../fixtures/AppFixtures";

test.describe("Menu Functionality", () => {
  test.beforeEach(async ({ app }) => {
    await app.widgetsNavigationService.openMenu();
    await app.menuPage.verifyBaseComponents();
  });

  test("Should display all menu items", async ({ app }) => {
    await app.menuPage.verifyMainItemsVisible();
  });

  test("Should show SUB SUB LIST when hovering Main Item 2", async ({ app }) => {
    await app.menuPage.verifySubMenuAppears();
  });

  test("Should hide SUB SUB LIST when not hovering", async ({ app }) => {
    await app.menuPage.verifySubMenuAppears();
    await app.menuPage.verifySubMenuDisappears();
  });

  test("Only Main Item 2 should have submenu", async ({ app }) => {
    await app.menuPage.verifyOnlyMainItem2HasSubmenu();
  });

  test("Main Item 1 should not have submenu", async ({ app }) => {
    await app.menuPage.verifyNoSubMenuForMainItem1();
  });

  test("Main Item 3 should not have submenu", async ({ app }) => {
    await app.menuPage.verifyNoSubMenuForMainItem3();
  });
});
