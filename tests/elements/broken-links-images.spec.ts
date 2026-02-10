import { test } from "../../fixtures/AppFixtures";

test.describe("Broken Links/Images Functionality", () => {
  test.beforeEach(async ({ app }) => {
    await app.elementsNavigationService.openBrokenLinksImages();
    await app.brokenLinksImagesPage.verifyBaseComponents();
  });

  test("Verify images", async ({ app }) => {
    await app.brokenLinksImagesPage.verifyImages();
  });

  test("Verify links", async ({ app }) => {
    await app.brokenLinksImagesPage.verifyLinks();
  });

  test("Complete page verification", async ({ app }) => {
    await app.brokenLinksImagesPage.verifyAllElements();
  });
});
