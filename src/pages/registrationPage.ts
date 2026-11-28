import type { Page } from "@playwright/test";
import config from "../regionConfig";
import type { CustomerRecord, CustomerRegistration } from "../api/types";

export class RegistrationPage {
  constructor(private readonly page: Page) {}

  async register(customer: CustomerRegistration): Promise<CustomerRecord> {
    await this.page.goto(new URL("register.htm", `${config.webBaseUrl}/`).toString());
    await this.page.fill('input[name="customer.firstName"]', customer.firstName);
    await this.page.fill('input[name="customer.lastName"]', customer.lastName);
    await this.page.fill('input[name="customer.address.street"]', customer.address);
    await this.page.fill('input[name="customer.address.city"]', customer.city);
    await this.page.fill('input[name="customer.address.state"]', customer.state);
    await this.page.fill('input[name="customer.address.zipCode"]', customer.zipCode);
    await this.page.fill('input[name="customer.phoneNumber"]', customer.phoneNumber);
    await this.page.fill('input[name="customer.ssn"]', customer.ssn);
    await this.page.fill('input[name="customer.username"]', customer.username);
    await this.page.fill('input[name="customer.password"]', customer.password);
    await this.page.fill('input[name="repeatedPassword"]', customer.password);

    await Promise.all([
      this.page.getByRole("heading", { name: "Accounts Overview" }).waitFor(),
      this.page.locator('input[value="Register"]').click(),
    ]);

    return { username: customer.username, password: customer.password };
  }
}
