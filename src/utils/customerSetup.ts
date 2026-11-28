import axios from "axios";
import type { Page } from "@playwright/test";
import { ApiClient } from "../api/apiClient";
import type { CustomerRecord, CustomerRegistration } from "../api/types";
import { RegistrationPage } from "../pages/registrationPage";

export class CustomerSetup {
  constructor(
    private readonly apiClient: ApiClient,
    private readonly page: Page,
  ) {}

  async create(customer: CustomerRegistration): Promise<CustomerRecord> {
    try {
      return (await this.apiClient.createCustomer(customer)).data;
    } catch (error) {
      if (!axios.isAxiosError(error) || ![400, 404, 405].includes(error.response?.status ?? 0)) {
        throw error;
      }
      return new RegistrationPage(this.page).register(customer);
    }
  }

  async delete(customerId: string): Promise<boolean> {
    try {
      await this.apiClient.deleteCustomer(customerId);
      return true;
    } catch (error) {
      if (axios.isAxiosError(error) && [400, 404, 405].includes(error.response?.status ?? 0)) {
        return false;
      }
      throw error;
    }
  }
}
