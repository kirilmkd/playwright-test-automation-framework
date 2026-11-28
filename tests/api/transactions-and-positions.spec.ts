import { test, expect } from "../../src/fixtures/apiTest";

function formatDate(value: string | number): string {
  const timestamp = typeof value === "number" ? value : Date.parse(value);
  const date = new Date(timestamp);
  if (!Number.isFinite(date.getTime())) {
    throw new Error(`Invalid transaction date: ${value}`);
  }
  const month = String(date.getUTCMonth() + 1).padStart(2, "0");
  const day = String(date.getUTCDate()).padStart(2, "0");
  return `${month}-${day}-${date.getUTCFullYear()}`;
}

test("Get Account Transactions on a Date", async ({
  apiClient,
  accountId,
  apiTransaction,
}) => {
  const response = await apiClient.getAccountTransactionsOnDate(
    accountId,
    formatDate(apiTransaction.date),
  );

  expect(response.status).toBe(200);
  expect(Array.isArray(response.data)).toBeTruthy();
  expect(response.data.length).toBeGreaterThan(0);
  expect(
    response.data.every(
      (transaction) => String(transaction.accountId) === accountId,
    ),
  ).toBeTruthy();
});

test("Get Customer Positions", async ({
  apiClient,
  apiCustomerId,
  apiPosition,
}) => {
  const response = await apiClient.getCustomerPositions(apiCustomerId);

  expect(response.status).toBe(200);
  expect(Array.isArray(response.data)).toBeTruthy();
  expect(
    response.data.some(
      (position) =>
        String(position.positionId) === String(apiPosition.positionId),
    ),
  ).toBeTruthy();
});
