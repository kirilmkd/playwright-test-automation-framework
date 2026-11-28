import { test, expect } from "../../src/fixtures/apiTest";

test("@mutating Transfers funds and updates both account balances", async ({
  apiClient,
  apiCustomerId,
  accountId,
}) => {
  const accountsResponse = await apiClient.getCustomerAccounts(apiCustomerId);
  let destination = accountsResponse.data.find(
    (account) => String(account.id) !== accountId && account.type !== "LOAN",
  );

  if (!destination) {
    const createdAccount = await apiClient.createAccount(
      apiCustomerId,
      1,
      accountId,
    );
    expect(createdAccount.status).toBe(200);
    destination = createdAccount.data;
  }

  const destinationId = String(destination.id);
  const sourceBefore = await apiClient.getAccount(accountId);
  const destinationBefore = await apiClient.getAccount(destinationId);

  const transferResponse = await apiClient.transfer(
    accountId,
    destinationId,
    0.01,
  );
  expect(transferResponse.status).toBe(200);
  expect(transferResponse.data.length).toBeGreaterThan(0);

  const sourceAfterTransfer = await apiClient.getAccount(accountId);
  const destinationAfterTransfer = await apiClient.getAccount(destinationId);
  expect(sourceAfterTransfer.data.balance).toBeLessThan(
    sourceBefore.data.balance,
  );
  expect(destinationAfterTransfer.data.balance).toBeGreaterThan(
    destinationBefore.data.balance,
  );
});

test("@mutating Withdraws funds and decreases the account balance", async ({
  apiClient,
  accountId,
}) => {
  const sourceBefore = await apiClient.getAccount(accountId);
  const withdrawResponse = await apiClient.withdraw(accountId, 0.01);
  expect(withdrawResponse.status).toBe(200);
  expect(withdrawResponse.data.length).toBeGreaterThan(0);

  const sourceAfterWithdraw = await apiClient.getAccount(accountId);
  expect(sourceAfterWithdraw.data.balance).toBeLessThan(sourceBefore.data.balance);
});
