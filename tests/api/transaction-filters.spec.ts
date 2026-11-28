import { test, expect } from "../../src/fixtures/apiTest";

function transactionDate(value: string | number, offsetDays = 0): Date {
  const timestamp = typeof value === "number" ? value : Date.parse(value);
  const date = new Date(timestamp);
  if (!Number.isFinite(date.getTime())) {
    throw new Error(`Invalid transaction date: ${value}`);
  }
  date.setUTCDate(date.getUTCDate() + offsetDays);
  return date;
}

function formatDate(date: Date): string {
  const month = String(date.getUTCMonth() + 1).padStart(2, "0");
  const day = String(date.getUTCDate()).padStart(2, "0");
  return `${month}-${day}-${date.getUTCFullYear()}`;
}

test("Get Account Transactions by Month and Type", async ({
  apiClient,
  accountId,
  apiTransaction,
}) => {
  const date = transactionDate(apiTransaction.date);
  const month = `${String(date.getUTCMonth() + 1).padStart(2, "0")}-${date.getUTCFullYear()}`;
  const response = await apiClient.getTransactionsByMonthAndType(
    accountId,
    month,
    apiTransaction.type,
  );

  expect(response.status).toBe(200);
  expect(Array.isArray(response.data)).toBeTruthy();
  expect(response.data.length).toBeGreaterThan(0);
  expect(
    response.data.every(
      (transaction) =>
        transaction.type === apiTransaction.type &&
        String(transaction.accountId) === accountId,
    ),
  ).toBeTruthy();
});

test("Get Account Transactions by Date Range", async ({
  apiClient,
  accountId,
  apiTransaction,
}) => {
  const fromDate = formatDate(transactionDate(apiTransaction.date, -1));
  const toDate = formatDate(transactionDate(apiTransaction.date, 1));
  const response = await apiClient.getTransactionsByDateRange(
    accountId,
    fromDate,
    toDate,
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
