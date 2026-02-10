import { test } from "../../fixtures/AppFixtures";

test.describe("Tool Tips Functionality", () => {
  test.beforeEach(async ({ app }) => {
    await app.widgetsNavigationService.openToolTips();
    await app.toolTipsPage.verifyBaseComponents();
  });

  test("Button tooltip visibility and text", async ({ app }) => {
    await app.toolTipsPage.verifyButtonTooltipVisible();
    await app.toolTipsPage.verifyButtonTooltipText();
  });

  test("Input field tooltip visibility and text", async ({ app }) => {
    await app.toolTipsPage.verifyInputTooltipVisible();
    await app.toolTipsPage.verifyInputTooltipText();
  });

  test("Link tooltip visibility and text", async ({ app }) => {
    await app.toolTipsPage.verifyLinkTooltipVisible();
    await app.toolTipsPage.verifyLinkTooltipText();
  });

  test("Tooltip disappears when not hovering", async ({ app }) => {
    await app.toolTipsPage.verifyButtonTooltipVisible();
    await app.toolTipsPage.verifyTooltipDisappearsAfterMove();
    await app.toolTipsPage.verifyInputTooltipVisible();
    await app.toolTipsPage.verifyTooltipDisappearsAfterMove();
  });
});
