import { test } from "../../fixtures/AppFixtures";
import { Checkbox } from "../../types/elements";
import { CheckboxState } from "../../constants/elements";

test.describe("Checkbox Functionality", () => {
  test.beforeEach(async ({ app }) => {
    await app.elementsNavigationService.openCheckBox();
    await app.checkBoxPage.verifyBaseComponents();
  });

  test("Select Home checkbox and verify", async ({ app }) => {
    await app.checkBoxPage.expandAll();
    await app.checkBoxPage.toggleCheckbox(Checkbox.HOME, CheckboxState.UNCHECKED);
    await app.checkBoxPage.verifySelectedItems(["home"]);
  });

  test("Select nested checkboxes", async ({ app }) => {
    await app.checkBoxPage.expandAll();
    await app.checkBoxPage.checkItem(Checkbox.HOME);
    await app.checkBoxPage.expandItem("desktop");
    await app.checkBoxPage.toggleCheckbox(Checkbox.DESKTOP, CheckboxState.UNCHECKED);
    await app.checkBoxPage.toggleCheckbox(Checkbox.NOTES, CheckboxState.UNCHECKED);
    await app.checkBoxPage.verifySelectedItems(["desktop", "notes"]);
  });

  test("Toggle checkbox state", async ({ app }) => {
    await app.checkBoxPage.expandAll();
    await app.checkBoxPage.verifyCheckboxToggled(Checkbox.DESKTOP, CheckboxState.CHECKED);
  });

  test("Select multiple items", async ({ app }) => {
    await app.checkBoxPage.expandAll();
    await app.checkBoxPage.checkItems([
      Checkbox.DESKTOP,
      Checkbox.DOCUMENTS,
      Checkbox.DOWNLOADS,
    ]);
    await app.checkBoxPage.verifySelectedItems(["desktop", "documents", "downloads"]);
  });
});
