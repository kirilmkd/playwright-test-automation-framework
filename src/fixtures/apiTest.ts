import { test as base, expect } from "@playwright/test";
import { ApiClient } from "../api/apiClient";
import type { Position, Transaction } from "../api/types";
import config from "../regionConfig";

type ApiFixtures = {
  apiClient: ApiClient;
  apiCustomerId: string;
  accountId: string;
  apiTransaction: Transaction & {
    id: string | number;
    amount: number;
    type: "Credit" | "Debit";
    date: string | number;
  };
  apiPosition: Position & {
    positionId: string | number;
    customerId: string | number;
  };
};

export const test = base.extend<ApiFixtures>({
  apiClient: async ({}, use) => {
    await use(new ApiClient());
  },
  apiCustomerId: async ({ apiClient }, use) => {
    const response = await apiClient.login(
      config.credentials.username,
      config.credentials.password,
    );
    if (response.data.id === undefined) {
      throw new Error("ParaBank API login did not return a customer ID");
    }
    await use(String(response.data.id));
  },
  accountId: async ({ apiClient, apiCustomerId }, use) => {
    const response = await apiClient.getCustomerAccounts(apiCustomerId);
    const account = response.data[0];
    if (!account) {
      throw new Error(`No accounts found for API customer ${apiCustomerId}`);
    }
    await use(String(account.id));
  },
  apiTransaction: async ({ apiClient, accountId }, use) => {
    const response = await apiClient.getAccountTransactions(accountId);
    const transaction = response.data[0];
    if (
      !transaction ||
      transaction.id === undefined ||
      transaction.amount === undefined ||
      transaction.type === undefined ||
      transaction.date === undefined
    ) {
      throw new Error(`No usable transactions found for API account ${accountId}`);
    }
    await use({
      ...transaction,
      id: transaction.id,
      amount: transaction.amount,
      type: transaction.type,
      date: transaction.date,
    });
  },
  apiPosition: async ({ apiClient, apiCustomerId }, use) => {
    const response = await apiClient.getCustomerPositions(apiCustomerId);
    const position = response.data
      .filter(
        (candidate) =>
          candidate.positionId !== undefined &&
          candidate.customerId !== undefined,
      )
      .sort(
        (left, right) =>
          Number(right.positionId) - Number(left.positionId),
      )[0];
    if (
      !position ||
      position.positionId === undefined ||
      position.customerId === undefined
    ) {
      throw new Error(`No usable positions found for API customer ${apiCustomerId}`);
    }
    await use({
      ...position,
      positionId: position.positionId,
      customerId: position.customerId,
    });
  },
});

export { expect };
