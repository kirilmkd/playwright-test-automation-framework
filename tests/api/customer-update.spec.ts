import { test, expect } from "../../src/fixtures/apiTest";
import config from "../../src/regionConfig";

test("@mutating Update Customer and Verify", async ({
  apiClient,
  apiCustomerId,
}) => {
  const before = await apiClient.getCustomer(apiCustomerId);
  const address = before.data.address;
  if (
    !before.data.firstName ||
    !before.data.lastName ||
    !address?.street ||
    !address.city ||
    !address.state ||
    !address.zipCode ||
    !before.data.phoneNumber ||
    !before.data.ssn
  ) {
    throw new Error("ParaBank customer response is missing update fields");
  }

  const updateResponse = await apiClient.updateCustomer(apiCustomerId, {
    firstName: before.data.firstName,
    lastName: before.data.lastName,
    street: address.street,
    city: address.city,
    state: address.state,
    zipCode: address.zipCode,
    phoneNumber: before.data.phoneNumber,
    ssn: before.data.ssn,
    username: config.credentials.username,
    password: config.credentials.password,
  });
  expect(updateResponse.status).toBe(200);
  expect(updateResponse.data.length).toBeGreaterThan(0);

  const after = await apiClient.getCustomer(apiCustomerId);
  expect(after.data.firstName).toBe(before.data.firstName);
  expect(after.data.lastName).toBe(before.data.lastName);
});
