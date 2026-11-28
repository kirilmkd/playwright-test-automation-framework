import { test as base, expect } from "@playwright/test";
import { ApiClient } from "../api/apiClient";
import type { CustomerRecord, CustomerRegistration } from "../api/types";
import { LoginPage } from "../pages/loginPage";
import { AccountsOverviewPage } from "../pages/accountsOverviewPage";
import config from "../regionConfig";
import { createCustomerData } from "../testData/customerFactory";
import { CustomerSetup } from "../utils/customerSetup";

type TestFixtures = {
  apiClient: ApiClient;
  loginPage: LoginPage;
  authenticatedAccountsPage: AccountsOverviewPage;
  accountId: string;
  customerData: CustomerRegistration;
  customerSetup: CustomerSetup;
  testCustomer: CustomerRecord;
};

function customerIdentifier(customer: CustomerRecord): string | undefined {
  const identifier = customer.customerId ?? customer.id ?? customer.customer?.id;
  if (identifier !== undefined) {
    return String(identifier);
  }
  return customer.username ?? customer.userName ?? customer.customer?.username;
}

export const test = base.extend<TestFixtures>({
  apiClient: async ({}, use) => {
    await use(new ApiClient());
  },
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  authenticatedAccountsPage: async ({ loginPage }, use) => {
    await use(await loginPage.login(config.credentials));
  },
  accountId: async ({ authenticatedAccountsPage }, use) => {
    await use(await authenticatedAccountsPage.firstAccountId());
  },
  customerData: async ({}, use) => {
    await use(createCustomerData());
  },
  customerSetup: async ({ apiClient, page }, use) => {
    await use(new CustomerSetup(apiClient, page));
  },
  testCustomer: async ({ customerData, customerSetup }, use) => {
    const customer = await customerSetup.create(customerData);
    try {
      await use(customer);
    } finally {
      const identifier = customerIdentifier(customer);
      if (identifier) {
        await customerSetup.delete(identifier);
      }
    }
  },
});

export { expect };
