import { test, expect } from "../../src/fixtures/apiTest";

test("@mutating Buys a position and returns it", async ({
  apiClient,
  apiCustomerId,
  accountId,
}) => {
  const runId = Date.now().toString().slice(-6);
  const positionName = `Playwright API test ${runId}`;
  const positionSymbol = `PWQ${runId}`;
  const buyResponse = await apiClient.buyPosition(
    apiCustomerId,
    accountId,
    positionName,
    positionSymbol,
    1,
    0.01,
  );

  expect(buyResponse.status).toBe(200);
  const purchasedPosition = buyResponse.data.find(
    (position) => position.name === positionName,
  );
  if (!purchasedPosition || purchasedPosition.positionId === undefined) {
    throw new Error(`Created position ${positionName} was not returned`);
  }
  expect(purchasedPosition.symbol).toBe(positionSymbol);
});

test("@mutating Sells all shares and removes the position", async ({
  apiClient,
  apiCustomerId,
  accountId,
}) => {
  const runId = Date.now().toString().slice(-6);
  const positionName = `Playwright API sell test ${runId}`;
  const positionSymbol = `PWS${runId}`;
  const buyResponse = await apiClient.buyPosition(
    apiCustomerId,
    accountId,
    positionName,
    positionSymbol,
    1,
    0.01,
  );
  expect(buyResponse.status).toBe(200);

  const purchasedPosition = buyResponse.data.find(
    (position) => position.name === positionName,
  );
  if (!purchasedPosition || purchasedPosition.positionId === undefined) {
    throw new Error(`Created position ${positionName} was not returned`);
  }

  const sellResponse = await apiClient.sellPosition(
    apiCustomerId,
    accountId,
    String(purchasedPosition.positionId),
    1,
    0.01,
  );
  expect(sellResponse.status).toBe(200);

  const currentPositions = await apiClient.getCustomerPositions(apiCustomerId);
  expect(
    currentPositions.data.some(
      (position) =>
        String(position.positionId) === String(purchasedPosition.positionId),
    ),
  ).toBeFalsy();
});
