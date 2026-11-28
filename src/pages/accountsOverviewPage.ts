import { expect, type Locator, type Page } from "@playwright/test";
import config from "../regionConfig";
import { AccountNavigation } from "../components/accountNavigation";
import { TransferFundsPage } from "./transferFundsPage";

export class AccountsOverviewPage {
  readonly heading: Locator;
  private readonly accountLinks: Locator;
  private readonly navigation: AccountNavigation;

  constructor(private readonly page: Page) {
    this.heading = page.getByRole("heading", { name: "Accounts Overview" });
    this.accountLinks = page.locator('a[href*="activity.htm?id="]');
    this.navigation = new AccountNavigation(page);
  }

  async waitUntilLoaded(): Promise<void> {
    await expect(this.heading).toBeVisible();
  }

  async firstAccountId(): Promise<string> {
    const href = await this.accountLinks.first().getAttribute("href");
    if (!href) {
      throw new Error("No account link found for the configured user");
    }

    const accountId = new URL(href, config.webBaseUrl).searchParams.get("id");
    if (!accountId) {
      throw new Error("Could not read the account ID from the account link");
    }
    return accountId;
  }

  accountLink(accountId: string): Locator {
    return this.page.locator(`a[href*="activity.htm?id=${accountId}"]`);
  }

  async openTransferFunds(): Promise<TransferFundsPage> {
    await this.navigation.openTransferFunds();
    const transferPage = new TransferFundsPage(this.page);
    await transferPage.waitUntilLoaded();
    return transferPage;
  }
}
