import { FILES } from "../../constants/common";
import { test } from "../../fixtures/AppFixtures";

test.describe("Upload and Download Functionality", () => {
  test.beforeEach(async ({ app }) => {
    await app.elementsNavigationService.openUploadDownloadPage();
    await app.uploadDownloadPage.verifyBaseComponents();
  });

  test.afterEach(async ({ app }) => {
    await app.uploadDownloadPage.clearDownloads();
  });

  test("Upload test file", async ({ app }) => {
    await app.uploadDownloadPage.uploadTestFile(FILES.uploadFile);
  });

  test("Download and verify file", async ({ app }) => {
    await app.uploadDownloadPage.verifyDownloadedFile(FILES.downloadFile);
  });
});
