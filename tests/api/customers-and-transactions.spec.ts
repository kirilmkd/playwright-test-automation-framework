import { test, expect } from "../../src/fixtures/apiTest";

test("Get Customer Details", async ({ apiClient, apiCustomerId }) => {
  const response = await apiClient.getCustomer(apiCustomerId);

  expect(response.status).toBe(200);
  expect(String(response.data.id)).toBe(apiCustomerId);
});

test("Get Account Transactions", async ({ apiClient, accountId }) => {
  const response = await apiClient.getAccountTransactions(accountId);

  expect(response.status).toBe(200);
  expect(Array.isArray(response.data)).toBeTruthy();
  expect(
    response.data.every(
      (transaction) => String(transaction.accountId) === accountId,
    ),
  ).toBeTruthy();
});
