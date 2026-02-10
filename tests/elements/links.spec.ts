import { LINKS, URL } from "../../constants/common";
import { test } from "../../fixtures/AppFixtures";

test.describe("Links Functionality", () => {
  test.beforeEach(async ({ app }) => {
    await app.elementsNavigationService.openLinks();
    await app.linksPage.verifyBaseComponents();
  });

  test("Home link should open new tab", async ({ app }) => {
    await app.linksPage.clickHomeLink();
    await app.linksPage.verifyNewTabOpened(URL.body);
  });

  test("HomeDYNAMIC link should open new tab", async ({ app }) => {
    await app.linksPage.clickHomeDynamicLink();
    await app.linksPage.verifyNewTabOpened(URL.body);
  });

  test.describe("Links API Tests", () => {
    test.beforeEach(async ({ app }) => {
      await app.elementsNavigationService.openLinks();
      await app.linksPage.verifyBaseComponents();
    });

    test("Check all API links", async ({ app }) => {
      for (const link of LINKS) {
        await app.linksPage.verifyLinkResponse(link.name, link.status, link.statusText);
      }
    });
  });
});
