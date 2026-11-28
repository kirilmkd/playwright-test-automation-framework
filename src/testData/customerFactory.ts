import { randomUUID } from "node:crypto";
import type { CustomerRegistration } from "../api/types";

export function createCustomerData(
  overrides: Partial<CustomerRegistration> = {},
): CustomerRegistration {
  return {
    firstName: "Test",
    lastName: "User",
    address: "1 Test St",
    city: "Testville",
    state: "TS",
    zipCode: "00000",
    phoneNumber: "000-000-0000",
    ssn: "000-00-0000",
    password: "pw12345",
    ...overrides,
    username: overrides.username ?? `testuser-${randomUUID()}`,
  };
}
