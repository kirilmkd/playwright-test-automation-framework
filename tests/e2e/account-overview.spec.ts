import { test, expect } from "../../src/fixtures/test";

test("Configured user's account is visible through UI and API", async ({
  apiClient,
  accountId,
  authenticatedAccountsPage,
}) => {
  const response = await apiClient.getAccount(accountId);

  expect(response.status).toBe(200);
  expect(String(response.data.id)).toBe(accountId);
  await expect(authenticatedAccountsPage.heading).toBeVisible();
  await expect(authenticatedAccountsPage.accountLink(accountId)).toBeVisible();
});
