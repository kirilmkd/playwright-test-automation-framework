import axios from "axios";
import { test, expect } from "../../src/fixtures/apiTest";

test.describe("API Error and Idempotency", () => {
  test("Invalid payload returns 4xx", async ({ apiClient }) => {
    let status: number | undefined;
    try {
      await apiClient.createCustomer({
        firstName: "",
        lastName: "",
        address: "",
        city: "",
        state: "",
        zipCode: "",
        phoneNumber: "",
        ssn: "",
        username: "",
        password: "",
      });
    } catch (error) {
      if (!axios.isAxiosError(error)) {
        throw error;
      }
      status = error.response?.status;
    }

    expect(status).toBeGreaterThanOrEqual(400);
    expect(status).toBeLessThan(500);
  });

  test("Idempotency: repeated GET returns same result", async ({ apiClient, accountId }) => {
    const r1 = await apiClient.getAccount(accountId);
    expect(r1.status).toBe(200);
    const r2 = await apiClient.getAccount(accountId);
    expect(r2.status).toBe(200);
    expect(String(r1.data.id)).toBe(accountId);
    expect(String(r2.data.id)).toBe(accountId);
  });
});
