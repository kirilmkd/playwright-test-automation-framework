import { test, expect } from "../../src/fixtures/apiTest";

test("@mutating Creates a savings account", async ({
  apiClient,
  apiCustomerId,
  accountId,
}) => {
  const createdAccount = await apiClient.createAccount(
    apiCustomerId,
    1,
    accountId,
  );
  expect(createdAccount.status).toBe(200);
  expect(createdAccount.data.id).toBeDefined();
  expect(String(createdAccount.data.customerId)).toBe(apiCustomerId);
  expect(createdAccount.data.type).toBe("SAVINGS");
});

test("@mutating Deposits funds and increases the account balance", async ({
  apiClient,
  accountId,
}) => {
  const initialAccount = await apiClient.getAccount(accountId);
  const depositResponse = await apiClient.deposit(accountId, 0.01);
  expect(depositResponse.status).toBe(200);
  expect(depositResponse.data.length).toBeGreaterThan(0);

  const updatedAccount = await apiClient.getAccount(accountId);
  expect(updatedAccount.data.balance).toBeGreaterThan(
    initialAccount.data.balance,
  );
});
