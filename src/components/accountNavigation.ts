import type { Page } from "@playwright/test";

export class AccountNavigation {
  constructor(private readonly page: Page) {}

  async openAccountsOverview(): Promise<void> {
    await this.page.getByRole("link", { name: "Accounts Overview", exact: true }).click();
    await this.page.waitForURL("**/overview.htm");
  }

  async openTransferFunds(): Promise<void> {
    await this.page.getByRole("link", { name: "Transfer Funds", exact: true }).click();
    await this.page.waitForURL("**/transfer.htm");
  }
}
