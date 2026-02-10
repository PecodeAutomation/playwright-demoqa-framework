import { test } from "../../fixtures/AppFixtures";

test.describe("Slider Functionality", () => {
  test.beforeEach(async ({ app }) => {
    await app.widgetsNavigationService.openSlider();
    await app.sliderPage.verifyBaseComponents();
  });

  test("Test value using keyboard arrows", async ({ app }) => {
    await app.sliderPage.setValue(50);
    await app.sliderPage.verifyExactValue(50);
  });

  test("Test value by dragging slider", async ({ app }) => {
    await app.sliderPage.dragSliderToValue(75);
    await app.sliderPage.verifyValueWithinRange(75);
  });

  test("Test min value - 0", async ({ app }) => {
    await app.sliderPage.setValue(0);
    await app.sliderPage.verifyMinValue();
  });

  test("Test max value - 100", async ({ app }) => {
    await app.sliderPage.setValue(100);
    await app.sliderPage.verifyMaxValue();
  });

  test("Test value display when moved", async ({ app }) => {
    const initialValue = await app.sliderPage.getCurrentValue();

    await app.sliderPage.setValue(initialValue + 10);
    await app.sliderPage.verifyValueChangedFrom(initialValue);
    await app.sliderPage.verifyExactValue(initialValue + 10);
  });
});
