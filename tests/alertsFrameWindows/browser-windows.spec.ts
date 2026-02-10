import { ENDPOINTS } from "../../constants/endpoints";
import { BROWSER_WINDOWS_MESSAGES } from "../../constants/messages/alertFrameWindows";
import { test } from "../../fixtures/AppFixtures";

test.describe("Browser Windows Functionality", () => {
  test.beforeEach(async ({ app }) => {
    await app.alertsFrameWindowsNavigationService.openBrowserWindows();
    await app.browserWindowsPage.verifyBaseComponents();
  });

  test("New tab functionality", async ({ app }) => {
    await app.browserWindowsPage.verifyNewTab(ENDPOINTS.sample);
  });

  test("New window functionality", async ({ app }) => {
    await app.browserWindowsPage.verifyNewWindow(ENDPOINTS.sample);
  });

  test("Message window functionality", async ({ app }) => {
    await app.browserWindowsPage.verifyMessageWindowText(
      BROWSER_WINDOWS_MESSAGES.knowledgeIncreasesBySharing
    );
  });

  test("All buttons functionality", async ({ app }) => {
    await app.browserWindowsPage.verifyAllButtons(
      ENDPOINTS.sample,
      ENDPOINTS.sample,
      BROWSER_WINDOWS_MESSAGES.knowledgeIncreasesBySharing
    );
  });
});
