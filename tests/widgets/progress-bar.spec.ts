import { expect } from "@playwright/test";
import { test } from "../../fixtures/AppFixtures";

test.describe("Progress Bar Functionality", () => {
  test.beforeEach(async ({ app }) => {
    await app.widgetsNavigationService.openProgressBar();
    await app.progressBarPage.verifyBaseComponents();
  });

  test("Test complete progress from 0% to 100%", async ({ app }) => {
    await app.progressBarPage.startProgress();
    await app.progressBarPage.waitForProgress(100);
    await app.progressBarPage.verifyProgressComplete();
  });

  test("Test stop and resume progress", async ({ app }) => {
    await app.progressBarPage.startProgress();
    await app.progressBarPage.waitForProgress(30);
    await app.progressBarPage.stopProgress();
    const pausedValue = await app.progressBarPage.getProgressValue();

    await app.progressBarPage.startProgress();
    await app.progressBarPage.waitForProgress(100);
    await app.progressBarPage.verifyProgressComplete();
    await app.progressBarPage.verifyProgressBetween(pausedValue, 100);
  });

  test("Test reset progress", async ({ app }) => {
    await app.progressBarPage.startProgress();
    await app.progressBarPage.waitForProgress(50);
    await app.progressBarPage.resetProgress();
    await app.progressBarPage.verifyProgressReset();
  });

  test("Test not exceed 100%", async ({ app }) => {
    await app.progressBarPage.startProgress();
    await app.progressBarPage.waitForProgress(100);
    await app.progressBarPage.verifyProgressComplete();
    await expect(app.progressBarPage.getProgressValue()).resolves.toBe(100);
  });
});
