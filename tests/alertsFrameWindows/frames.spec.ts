import { test } from "../../fixtures/AppFixtures";
import { FrameContent } from "../../types/alerts-frame-windows";

test.describe("Frames Functionality", () => {
  test.beforeEach(async ({ app }) => {
    await app.alertsFrameWindowsNavigationService.openFrames();
    await app.framesPage.verifyBaseComponents();
  });

  test("Frame 1 contains correct content", async ({ app }) => {
    await app.framesPage.verifySingleFrame("frame1", FrameContent.FRAME_ONE_CONTENT);
  });

  test("Frame 2 contains correct content", async ({ app }) => {
    await app.framesPage.verifySingleFrame("frame2", FrameContent.FRAME_TWO_CONTENT);
  });

  test("All frames and main page content", async ({ app }) => {
    await app.framesPage.verifyAllFramesContent();
  });
});
