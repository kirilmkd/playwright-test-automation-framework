import { test, expect } from "../../src/fixtures/test";

test("Login page is displayed correctly", async ({ loginPage, page }) => {
  await loginPage.goto();
  await expect(page).toHaveTitle(/ParaBank/i);
});

test("Bad login shows error message or leaves the login form available", async ({ loginPage, page }) => {
  await loginPage.goto();
  const loginResponse = page
    .waitForResponse((response) => response.url().includes("login") || response.status() >= 400, {
      timeout: 3000,
    })
    .catch(() => null);
  await loginPage.submitCredentials({ username: "wronguser", password: "badpw" });
  await loginResponse;

  const errorMessage = page.getByText(/The username and password could not be verified/i);
  const loginForm = page.locator('input[name="username"]');
  await expect(errorMessage.or(loginForm)).toBeVisible();
});
