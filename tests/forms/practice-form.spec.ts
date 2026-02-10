import dayjs from "dayjs";
import { test } from "../../fixtures/AppFixtures";
import { UserDataFactory } from "../../fixtures/UserDataFactory";
import { FILES } from "../../constants/common";

test.describe("Practice Form Functionality", () => {
  test.beforeEach(async ({ app }) => {
    await app.formsNavigationService.openPracticeForm();
    await app.practiceFormPage.verifyBaseComponents();
  });

  test("Submit minimal valid form", async ({ app }) => {
    const testUser = UserDataFactory.getMinimalPracticeFormUser();

    await app.practiceFormPage.formComponent.fillFirstName(testUser.firstName);
    await app.practiceFormPage.formComponent.fillLastName(testUser.lastName);
    await app.practiceFormPage.formComponent.selectGender(testUser.gender);
    await app.practiceFormPage.formComponent.fillMobileNumber(testUser.mobile);
    await app.practiceFormPage.formComponent.clickSubmit();
    await app.practiceFormPage.verifyFirstLastName(testUser.firstName, testUser.lastName);
    await app.practiceFormPage.verifyGender(testUser.gender);
    await app.practiceFormPage.verifyMobileNumber(testUser.mobile);
  });

  test("Submit full form with all fields", async ({ app }) => {
    const testUser = UserDataFactory.getRandomPracticeFormUser();
    const dateOfBirth = dayjs().subtract(18, "year").format("DD MMMM, YYYY");

    await app.practiceFormPage.formComponent.fillFirstName(testUser.firstName);
    await app.practiceFormPage.formComponent.fillLastName(testUser.lastName);
    await app.practiceFormPage.formComponent.fillEmail(testUser.email);
    await app.practiceFormPage.formComponent.selectGender(testUser.gender);
    await app.practiceFormPage.formComponent.fillMobileNumber(testUser.mobile);
    await app.practiceFormPage.formComponent.setDateOfBirth(dateOfBirth);
    await app.practiceFormPage.formComponent.selectSubjects(testUser.subjects);
    await app.practiceFormPage.formComponent.selectHobbies(testUser.hobbies);
    await app.practiceFormPage.formComponent.uploadPicture(testUser.picture);
    await app.practiceFormPage.formComponent.selectState(testUser.state);
    await app.practiceFormPage.formComponent.selectCity(testUser.city);
    await app.practiceFormPage.formComponent.clickSubmit();
    await app.practiceFormPage.verifyFirstLastName(testUser.firstName, testUser.lastName);
    await app.practiceFormPage.verifyEmail(testUser.email);
    await app.practiceFormPage.verifyGender(testUser.gender);
    await app.practiceFormPage.verifyMobileNumber(testUser.mobile);
    await app.practiceFormPage.verifyBirthDate(dayjs(dateOfBirth).format("DD MMMM,YYYY"));
    await app.practiceFormPage.verifySubjects(testUser.subjects.join(", "));
    await app.practiceFormPage.verifyHobbies(testUser.hobbies.join(", "));
    await app.practiceFormPage.verifyPicture(FILES.uploadFile);
    await app.practiceFormPage.verifyStateAndCity(testUser.state, testUser.city);
  });
});
