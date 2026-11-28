import { test, expect } from "../../src/fixtures/apiTest";

test("Get Transaction by ID", async ({ apiClient, apiTransaction }) => {
  const response = await apiClient.getTransaction(String(apiTransaction.id));

  expect(response.status).toBe(200);
  expect(String(response.data.id)).toBe(String(apiTransaction.id));
});

test("Get Account Transactions by Amount", async ({
  apiClient,
  accountId,
  apiTransaction,
}) => {
  const response = await apiClient.getTransactionsByAmount(
    accountId,
    apiTransaction.amount,
  );

  expect(response.status).toBe(200);
  expect(Array.isArray(response.data)).toBeTruthy();
  expect(response.data.length).toBeGreaterThan(0);
  expect(
    response.data.every(
      (transaction) =>
        transaction.amount === apiTransaction.amount &&
        String(transaction.accountId) === accountId,
    ),
  ).toBeTruthy();
});
