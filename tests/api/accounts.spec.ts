import { test, expect } from "@playwright/test";
import Ajv from "ajv";
import { ApiClient } from "../../src/apiClient";
import { getConfiguredAccountId } from "../../src/testUtils";

const ajv = new Ajv();

test("API Happy Path - Get Account", async ({ page }) => {
  const client = new ApiClient();
  const accountId = await getConfiguredAccountId(page);
  const response = await client.getAccount(accountId);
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
