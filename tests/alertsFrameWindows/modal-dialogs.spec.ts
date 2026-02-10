import { test } from "../../fixtures/AppFixtures";

test.describe("Modal Dialogs Functionality", () => {
  test.beforeEach(async ({ app }) => {
    await app.alertsFrameWindowsNavigationService.openModalDialogs();
    await app.modalDialogsPage.verifyBaseComponents();
  });

  test("Small modal workflow", async ({ app }) => {
    await app.modalDialogsPage.verifySmallModal();
  });

  test("Large modal workflow", async ({ app }) => {
    await app.modalDialogsPage.verifyLargeModal();
  });

  test("All modals workflow", async ({ app }) => {
    await app.modalDialogsPage.verifyAllModalsWorkflow();
  });
});
