import { test, expect } from "@playwright/test";
import config from "../../src/regionConfig";
import { ApiClient } from "../../src/apiClient";
import { getConfiguredAccountId } from "../../src/testUtils";

test("Login page is displayed correctly", async ({ page }) => {
	await page.goto(config.webBaseUrl);
	await expect(page).toHaveTitle(/ParaBank/i);
});

test("Web + API integration: account appears in UI", async ({ page }) => {
	const client = new ApiClient();
	const accountId = await getConfiguredAccountId(page);
	const apiResp = await client.getAccount(accountId);
	expect(apiResp.status).toBe(200);
	await expect(page.getByRole('heading', { name: 'Accounts Overview' })).toBeVisible();
	expect(String(apiResp.data.id)).toBe(accountId);
	const acctLink = page.locator(`a[href*="activity.htm?id=${accountId}"]`);
	await expect(acctLink).toBeVisible();
});
