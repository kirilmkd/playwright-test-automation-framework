import { test, expect } from "../../src/fixtures/apiTest";
import Ajv from "ajv";

const ajv = new Ajv();

test("API Happy Path - Get Account", async ({ apiClient, accountId }) => {
  const response = await apiClient.getAccount(accountId);
  expect(response.status).toBe(200);

  const schema = {
    type: "object",
    properties: {
      balance: { type: "number" }
    },
    required: ["balance"],
  };

  const validate = ajv.compile(schema);
  const valid = validate(response.data);
  expect(valid, `Schema errors: ${JSON.stringify(validate.errors)}`).toBeTruthy();
  expect(Number.isFinite(response.data.balance)).toBeTruthy();
});

test("Get Customer Accounts", async ({ apiClient, apiCustomerId, accountId }) => {
  const response = await apiClient.getCustomerAccounts(apiCustomerId);

  expect(response.status).toBe(200);
  expect(Array.isArray(response.data)).toBeTruthy();
  expect(response.data.map((account) => String(account.id))).toContain(accountId);
});
