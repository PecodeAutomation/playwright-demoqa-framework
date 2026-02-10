import { test } from "../../fixtures/AppFixtures";
import { UserDataFactory } from "../../fixtures/UserDataFactory";
import { WebTablesFormUser } from "../../types/interfaces/user";

test.describe("Web Tables Functionality", () => {
  let testData: WebTablesFormUser;

  test.beforeEach(async ({ app }) => {
    await app.elementsNavigationService.openWebTables();
    await app.webTablesPage.verifyBaseComponents();
  });

  test.beforeEach(async ({}) => {
    const user = UserDataFactory.getRandomUser();
    testData = {
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
      age: user.age?.toString() || "30",
      salary: "50000",
      department: "IT",
    };
  });

  test("Positive: Add new record to table", async ({ app }) => {
    const initialCount = await app.webTablesPage.getRowCount();

    await app.webTablesPage.addNewRecord(testData);
    await app.webTablesPage.assertRowCount(initialCount);
    await app.webTablesPage.assertRecordExists(testData);
  });

  test("Positive: Edit existing record", async ({ app }) => {
    await app.webTablesPage.addNewRecord(testData);

    const updatedData: WebTablesFormUser = {
      ...testData,
      salary: "60000",
      department: "Engineering",
    };

    await app.webTablesPage.editRecord(0, updatedData);
    await app.webTablesPage.assertRecordExists(updatedData);
  });

  test("Positive: Delete record from table", async ({ app }) => {
    await app.webTablesPage.addNewRecord(testData);
    const countBeforeDelete = await app.webTablesPage.getRowCount();

    await app.webTablesPage.deleteRecord(0);
    await app.webTablesPage.assertRowCount(countBeforeDelete);
    await app.webTablesPage.searchRecord(testData.firstName);
  });

  test("Positive: Search for records", async ({ app }) => {
    await app.webTablesPage.addNewRecord(testData);

    const uniqueName = `Search_${Date.now()}`;
    const searchableData: WebTablesFormUser = {
      ...testData,
      firstName: uniqueName,
    };

    await app.webTablesPage.addNewRecord(searchableData);
    await app.webTablesPage.searchRecord(uniqueName);
    await app.webTablesPage.assertRowDataMatches(0, { firstName: uniqueName });
  });

  test("Negative: Add record with invalid email", async ({ app }) => {
    const invalidData: WebTablesFormUser = {
      ...testData,
      email: "invalid-email",
    };

    await app.webTablesPage.addNewRecord(invalidData);
    await app.webTablesPage.formComponent.verifyEmailError();
  });

  test.skip("Boundary: Maximum field lengths", async ({ app }) => {
    const boundaryData: WebTablesFormUser = {
      firstName: "A".repeat(100),
      lastName: "B".repeat(100),
      email: `${"C".repeat(50)}@test.com`,
      age: "999",
      salary: "999999",
      department: "D".repeat(100),
    };

    await app.webTablesPage.addNewRecord(boundaryData);
    await app.webTablesPage.assertRecordExists(boundaryData);
  });
});
