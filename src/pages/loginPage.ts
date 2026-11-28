import type { Page } from "@playwright/test";
import config, { type Credentials } from "../regionConfig";
import { AccountsOverviewPage } from "./accountsOverviewPage";

export class LoginPage {
  constructor(private readonly page: Page) {}

  async goto(): Promise<void> {
    await this.page.goto(config.webBaseUrl);
  }

  async submitCredentials(credentials: Credentials): Promise<void> {
    await this.page.fill('input[name="username"]', credentials.username);
    await this.page.fill('input[name="password"]', credentials.password);
    await this.page.locator('input[value="Log In"]').click();
  }

  async login(credentials: Credentials): Promise<AccountsOverviewPage> {
    await this.goto();
    await Promise.all([
      this.page.waitForURL("**/overview.htm"),
      this.submitCredentials(credentials),
    ]);

    const accountsPage = new AccountsOverviewPage(this.page);
    await accountsPage.waitUntilLoaded();
    return accountsPage;
  }
}
