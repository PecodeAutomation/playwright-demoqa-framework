import { test } from "../../fixtures/AppFixtures";

test.describe("Nested Frames Functionality", () => {
  test.beforeEach(async ({ app }) => {
    await app.alertsFrameWindowsNavigationService.openNestedFrames();
    await app.nestedFramesPage.verifyBaseComponents();
  });

  test("Parent frame contains correct content", async ({ app }) => {
    await app.nestedFramesPage.verifyParentFrameContent();
  });

  test("Child frame contains correct content", async ({ app }) => {
    await app.nestedFramesPage.verifyChildFrameContent();
  });

  test("Full frames hierarchy verification", async ({ app }) => {
    await app.nestedFramesPage.verifyFullHierarchy();
  });
});
