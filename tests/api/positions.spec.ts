import { test, expect } from "../../src/fixtures/apiTest";

test("Get Position by ID", async ({ apiClient, apiPosition }) => {
  const response = await apiClient.getPosition(String(apiPosition.positionId));

  expect(response.status).toBe(200);
  expect(String(response.data.positionId)).toBe(String(apiPosition.positionId));
});

test("Get Position History by Date Range", async ({
  apiClient,
  apiPosition,
}) => {
  test.fail(
    true,
    "ParaBank returns 400 for position history even when the position exists",
  );
  const response = await apiClient.getPositionHistory(
    String(apiPosition.positionId),
    "01-01-2026",
    "12-31-2026",
  );

  expect(response.status).toBe(200);
  expect(Array.isArray(response.data)).toBeTruthy();
});
