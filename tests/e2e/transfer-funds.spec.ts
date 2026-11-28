import { test, expect } from "../../src/fixtures/test";

test("@mutating Double-submit transfer is idempotent or rejected", async ({ authenticatedAccountsPage }) => {
  const transferPage = await authenticatedAccountsPage.openTransferFunds();
  await transferPage.fillTransfer("1");
  await Promise.all([transferPage.submit(), transferPage.submit()]);
  await expect(transferPage.completion.or(transferPage.duplicateMessage)).toBeVisible({
    timeout: 5000,
  });
});
