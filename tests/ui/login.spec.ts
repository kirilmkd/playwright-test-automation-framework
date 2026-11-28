import { test, expect } from "../../src/fixtures/test";

test("Login page is displayed correctly", async ({ loginPage, page }) => {
  await loginPage.goto();
  await expect(page).toHaveTitle(/ParaBank/i);
});

test("Rejects invalid credentials with the expected error message", async ({
  loginPage,
  page,
}) => {
  await loginPage.goto();
  await loginPage.submitCredentials({ username: "wronguser", password: "badpw" });

  await expect(
    page.getByText("The username and password could not be verified."),
  ).toBeVisible();
});
