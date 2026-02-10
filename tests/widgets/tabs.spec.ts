import { TABS_CONTENT } from "../../constants/widgets";
import { test } from "../../fixtures/AppFixtures";
import { Tabs } from "../../types/widgets";

test.describe("Tabs Functionality", () => {
  test.beforeEach(async ({ app }) => {
    await app.widgetsNavigationService.openTabs();
    await app.tabsPage.verifyBaseComponents();
  });

  test("Should switch between What and Origin tabs", async ({ app }) => {
    await app.tabsPage.verifyTabIsActive(Tabs.WHAT);
    await app.tabsPage.verifyTabContentContains(Tabs.WHAT, TABS_CONTENT.whatTab);

    await app.tabsPage.switchToTab(Tabs.ORIGIN);
    await app.tabsPage.verifyTabIsActive(Tabs.ORIGIN);
    await app.tabsPage.verifyTabContentContains(Tabs.ORIGIN, TABS_CONTENT.originTab);
  });

  test("Should switch to Use tab", async ({ app }) => {
    await app.tabsPage.switchToTab(Tabs.USE);
    await app.tabsPage.verifyTabIsActive(Tabs.USE);
    await app.tabsPage.verifyTabContentContains(Tabs.USE, TABS_CONTENT.useTab);
  });

  test("Should verify More tab is disabled", async ({ app }) => {
    await app.tabsPage.verifyTabIsDisabled(Tabs.MORE);
  });
});
