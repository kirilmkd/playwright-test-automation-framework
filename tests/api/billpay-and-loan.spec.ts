import { test, expect } from "../../src/fixtures/apiTest";

test("@mutating Pays a bill and returns the payment result", async ({
  apiClient,
  apiCustomerId,
  accountId,
}) => {
  const accountsResponse = await apiClient.getCustomerAccounts(apiCustomerId);
  let payeeAccount = accountsResponse.data.find(
    (account) => String(account.id) !== accountId && account.type !== "LOAN",
  );
  if (!payeeAccount) {
    const createdAccount = await apiClient.createAccount(
      apiCustomerId,
      1,
      accountId,
    );
    expect(createdAccount.status).toBe(200);
    payeeAccount = createdAccount.data;
  }

  const billPayResponse = await apiClient.billPay(accountId, 0.01, {
    name: "Playwright API Test Payee",
    address: {
      street: "1 Test Street",
      city: "Test City",
      state: "CA",
      zipCode: "90000",
    },
    phoneNumber: "555-0100",
    accountNumber: Number(payeeAccount.id),
  });
  expect(billPayResponse.status).toBe(200);
  expect(billPayResponse.data.amount).toBe(0.01);
  expect(billPayResponse.data.accountId).toBeDefined();
});

test("@mutating Returns a decision for a loan request", async ({
  apiClient,
  apiCustomerId,
  accountId,
}) => {
  const loanResponse = await apiClient.requestLoan(
    apiCustomerId,
    1,
    0.01,
    accountId,
  );
  expect(loanResponse.status).toBe(200);
  expect(loanResponse.data.loanProviderName).toBeTruthy();
  expect(typeof loanResponse.data.approved).toBe("boolean");
});
