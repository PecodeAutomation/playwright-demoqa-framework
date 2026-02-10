import { Alerts, DIALOG_PROMPT } from "../../constants/alertsFrameWindows";
import { ALERTS_MESSAGES } from "../../constants/messages/alertFrameWindows";
import { test } from "../../fixtures/AppFixtures";

test.describe("Alerts Functionality", () => {
  test.beforeEach(async ({ app }) => {
    await app.alertsFrameWindowsNavigationService.openAlerts();
    await app.alertsPage.verifyBaseComponents();
  });

  test("Verify simple alert", async ({ app }) => {
    await app.alertsPage.triggerSimpleAlert();
  });

  test("Verify timer alert", async ({ app }) => {
    await app.alertsPage.triggerTimerAlert();
  });

  test("Verify confirm alert - accept", async ({ app }) => {
    await app.alertsPage.triggerConfirmAlert(Alerts.DIALOG_ACCEPT);
    await app.alertsPage.verifyConfirmResult(ALERTS_MESSAGES.youSelectedOk);
  });

  test("Verify confirm alert - dismiss", async ({ app }) => {
    await app.alertsPage.triggerConfirmAlert(Alerts.DIALOG_DISMISS);
    await app.alertsPage.verifyConfirmResult(ALERTS_MESSAGES.youSelectedCancel);
  });

  test("Verify prompt alert - with text", async ({ app }) => {
    await app.alertsPage.triggerPromptAlert(DIALOG_PROMPT.simpleText);
    await app.alertsPage.verifyPromptResult(`You entered ${DIALOG_PROMPT.simpleText}`);
  });
});
