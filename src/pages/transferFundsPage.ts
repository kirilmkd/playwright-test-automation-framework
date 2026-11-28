import { expect, type Locator, type Page } from "@playwright/test";

export class TransferFundsPage {
  readonly completion: Locator;
  readonly duplicateMessage: Locator;
  private readonly fromAccount: Locator;
  private readonly toAccount: Locator;

  constructor(private readonly page: Page) {
    this.completion = page.getByText(/Transfer Complete/i);
    this.duplicateMessage = page.getByText(/Duplicate/i);
    this.fromAccount = page.locator("#fromAccountId");
    this.toAccount = page.locator("#toAccountId");
  }

  async waitUntilLoaded(): Promise<void> {
    await expect(this.page.getByRole("heading", { name: "Transfer Funds" })).toBeVisible();
    await expect(this.fromAccount.locator("option").first()).toBeAttached();
    await expect(this.toAccount.locator("option").nth(1)).toBeAttached();
  }

  async fillTransfer(amount: string): Promise<void> {
    const fromAccountId = await this.fromAccount.locator("option").first().getAttribute("value");
    const toAccountId = await this.toAccount.locator("option").nth(1).getAttribute("value");
    if (!fromAccountId || !toAccountId || fromAccountId === toAccountId) {
      throw new Error("The transfer form does not provide two distinct accounts");
    }

    await this.fromAccount.selectOption(fromAccountId);
    await this.toAccount.selectOption(toAccountId);
    await this.page.locator("#amount").fill(amount);
  }

  async submit(): Promise<void> {
    await this.page.locator('input[type="submit"][value="Transfer"]').click();
  }
}
