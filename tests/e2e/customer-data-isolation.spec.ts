import { test, expect } from "../../src/fixtures/test";

test("@mutating Creates isolated customer test data", async ({ apiClient, customerData, testCustomer }) => {
  const customerId = testCustomer.customerId ?? testCustomer.id ?? testCustomer.customer?.id;
  const username = testCustomer.username ?? testCustomer.userName ?? testCustomer.customer?.username;

  if (customerId !== undefined) {
    const response = await apiClient.getCustomer(String(customerId));
    expect(response.status).toBe(200);
  } else {
    expect(username).toBe(customerData.username);
  }
});
