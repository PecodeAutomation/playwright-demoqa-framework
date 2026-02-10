import { ACCORDIAN_CONTENT, ContentState } from "../../constants/widgets";
import { test } from "../../fixtures/AppFixtures";
import { Accordian } from "../../types/widgets";

test.describe("Accordian Functionality", () => {
  test.beforeEach(async ({ app }) => {
    await app.widgetsNavigationService.openAccordian();
    await app.accordianPage.verifyBaseComponents();
  });

  test("Verify initial state of accordion", async ({ app }) => {
    await app.accordianPage.verifyInitialState();
  });

  test("Verify first section content", async ({ app }) => {
    await app.accordianPage.verifySectionContent(
      Accordian.FIRST_SECTION,
      ACCORDIAN_CONTENT.firstSection
    );
  });

  test("Verify second section can be expanded and contains correct text", async ({ app }) => {
    await app.accordianPage.verifySectionState(
      Accordian.SECOND_SECTION,
      ContentState.isNotVisible
    );
    await app.accordianPage.toggleSection(Accordian.SECOND_SECTION);
    await app.accordianPage.verifySectionState(
      Accordian.SECOND_SECTION,
      ContentState.isVisible
    );
    await app.accordianPage.verifySectionContent(
      Accordian.SECOND_SECTION,
      ACCORDIAN_CONTENT.secondSection
    );
  });

  test("Verify third section can be expanded and contains correct text", async ({ app }) => {
    await app.accordianPage.verifySectionState(
      Accordian.THIRD_SECTION,
      ContentState.isNotVisible
    );
    await app.accordianPage.toggleSection(Accordian.THIRD_SECTION);
    await app.accordianPage.verifySectionState(
      Accordian.THIRD_SECTION,
      ContentState.isVisible
    );
    await app.accordianPage.verifySectionContent(
      Accordian.THIRD_SECTION,
      ACCORDIAN_CONTENT.thirdSection
    );
  });

  test("Verify accordion behavior - only one section expanded at a time", async ({ app }) => {
    await app.accordianPage.verifyInitialState();

    await app.accordianPage.toggleSection(Accordian.SECOND_SECTION);
    await app.accordianPage.verifySectionState(
      Accordian.FIRST_SECTION,
      ContentState.isNotVisible
    );
    await app.accordianPage.verifySectionState(
      Accordian.SECOND_SECTION,
      ContentState.isVisible
    );
    await app.accordianPage.verifySectionState(
      Accordian.THIRD_SECTION,
      ContentState.isNotVisible
    );

    await app.accordianPage.toggleSection(Accordian.THIRD_SECTION);
    await app.accordianPage.verifySectionState(
      Accordian.FIRST_SECTION,
      ContentState.isNotVisible
    );
    await app.accordianPage.verifySectionState(
      Accordian.SECOND_SECTION,
      ContentState.isNotVisible
    );
    await app.accordianPage.verifySectionState(
      Accordian.THIRD_SECTION,
      ContentState.isVisible
    );

    await app.accordianPage.toggleSection(Accordian.FIRST_SECTION);
    await app.accordianPage.verifySectionState(
      Accordian.FIRST_SECTION,
      ContentState.isVisible
    );
    await app.accordianPage.verifySectionState(
      Accordian.SECOND_SECTION,
      ContentState.isNotVisible
    );
    await app.accordianPage.verifySectionState(
      Accordian.THIRD_SECTION,
      ContentState.isNotVisible
    );
  });
});
