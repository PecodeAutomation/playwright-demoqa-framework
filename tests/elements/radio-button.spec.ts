import { test } from "../../fixtures/AppFixtures";
import { RADIO_BUTTON_MESSAGES } from "../../constants/messages/elements";

test.describe("Radio Button Functionality", () => {
  test.beforeEach(async ({ app }) => {
    await app.elementsNavigationService.openRadioButton();
    await app.radioButtonPage.verifyBaseComponents();
  });

  test('Positive: Select "Yes" radio button', async ({ app }) => {
    await app.radioButtonPage.selectAndVerify(RADIO_BUTTON_MESSAGES.yes);
  });

  test('Positive: Select "Impressive" radio button', async ({ app }) => {
    await app.radioButtonPage.selectAndVerify(RADIO_BUTTON_MESSAGES.impressive);
  });

  test('Negative: Try to select disabled "No" radio button', async ({ app }) => {
    await app.radioButtonPage.assertNoDisabled();
    await app.radioButtonPage.selectAndVerify(RADIO_BUTTON_MESSAGES.no);
  });

  test("Switching between options", async ({ app }) => {
    await app.radioButtonPage.selectYes();
    await app.radioButtonPage.assertYesSelected();

    await app.radioButtonPage.selectImpressive();
    await app.radioButtonPage.assertYesSelected(false);
    await app.radioButtonPage.assertImpressiveSelected();

    await app.radioButtonPage.selectYes();
    await app.radioButtonPage.assertImpressiveSelected(false);
    await app.radioButtonPage.assertYesSelected();
  });

  test("Verify initial state", async ({ app }) => {
    await app.radioButtonPage.verifyBaseComponents();
    await app.radioButtonPage.verifyQuestionText();
    await app.radioButtonPage.assertInitialState();
  });
});
