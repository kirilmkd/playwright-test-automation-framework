# Playwright Test Automation Framework

## Overview

This repository is a multi-region Playwright + TypeScript framework with separately runnable API, UI, and end-to-end layers, backed by shared configuration and fixtures.

Chosen application: ParaBank demo site (web UI + REST API) hosted at https://parabank.parasoft.com/parabank. ParaBank is suitable because it models banking flows; note that it may contain intentional defects or periodic data resets — any such behaviors are called out in test failure contexts.

Key goals covered:
- API, UI, and E2E layers runnable independently with shared fixtures and utilities.
- Region switching via configuration files under `config/regions/*.json` without changing test code.
- Happy path, error state, and schema/edge-case checks (API tests include schema validation via `ajv`).
- End-to-end tests verify behavior across the UI and API.
- CI workflow runs API, UI, and E2E jobs independently or together.

## Repository Layout

- `src/api/` — typed API client and API response types.
- `src/components/` — reusable UI components such as account navigation.
- `src/fixtures/test.ts` — browser-backed authentication and test-data lifecycle fixtures.
- `src/fixtures/apiTest.ts` — API-only fixtures; discovers the configured customer and account via REST.
- `src/pages/` — page objects for login, registration, account overview, and transfers.
- `src/testData/` — test-data factories.
- `src/utils/` — shared setup/lifecycle helpers.
- `src/regionConfig.ts` — validated, centralized configuration loader.
- `config/regions/*.json` — per-region configuration (base URLs, credentials, locale, currency).
- `tests/api/` — API-focused tests.
- `tests/ui/` — UI-only tests.
- `tests/e2e/` — cross-layer and end-to-end user journeys.
- `.github/workflows/ci.yml` — separate API, UI, and E2E jobs.

## Prerequisites

- Node.js 18+ installed
- Git

On Windows PowerShell you may need to allow script execution or use `npm.cmd` if you encounter an execution policy error.

## Install dependencies

Install packages and Playwright browsers for UI/E2E tests:

```bash
npm ci
npx playwright install --with-deps
```

If PowerShell blocks `npm`, either run:

```powershell
Set-ExecutionPolicy Bypass -Scope Process -Force
npm ci
```

or run the shim:

```powershell
npm.cmd ci
```

## Region configuration

Regions are configured under `config/regions/`. Default region is `us`. To change region at runtime set the `REGION` environment variable.

Linux / macOS:

```bash
REGION=eu npx playwright test
```

PowerShell:

```powershell
$env:REGION = 'eu'
npx playwright test
```

## Running tests locally

Run all tests:

```bash
npm test
```

Run only API tests:

```bash
npm run test:api
```

Run all API tests, including state-changing tests:

```bash
npm run test:api:all
```

Run only UI tests:

```bash
npm run test:ui
```

Run end-to-end tests:

```bash
npm run test:e2e
```

Run a single test file:

```bash
npx playwright test tests/ui/login.spec.ts
```

Run the UI suite in a visible browser:

```bash
npm run test:ui:headed
```

The API and E2E layers include tagged mutating tests, which may leave customer records, accounts, transactions, loans, or positions in the public demo. `npm run test:api` excludes API mutations by default; `npm run test:api:all` includes them. CI excludes mutations by default unless `include_mutating` is enabled in a manual workflow run.

Run tests tagged as mutating (bank data, balances, loans, and positions):

```bash
npm run test:mutating
```

These tests can leave data behind in the public demo. Run them only when that side effect is acceptable.

## Test layers and patterns

- Page objects keep browser selectors and actions out of test bodies (`src/pages/`).
- `AccountNavigation` is a reusable component shared by account pages.
- Fixtures in `src/fixtures/apiTest.ts` discover a customer and account using API calls only; they do not depend on a browser page.
- Fixtures in `src/fixtures/test.ts` provide browser-backed authentication, generated customer data, and customer setup/cleanup.
- `ApiClient` owns HTTP configuration and typed account/customer operations (`src/api/`).
- `createCustomerData()` creates unique test customers (`src/testData/`).
- `src/regionConfig.ts` validates region JSON and supports environment overrides: `REGION`, `WEB_BASE_URL`, `API_BASE_URL`, `TEST_USERNAME`, and `TEST_PASSWORD`.
- Keep API, UI, and E2E tests in separate folders and run them independently with the npm scripts above.

### Current test coverage

- `tests/api/` — API-only account, customer, transaction, and position reads; invalid-payload handling; and tagged state-changing workflows.
- `tests/ui/` — login-page rendering and invalid-login behavior.
- `tests/e2e/` — configured user's account checked across UI/API, customer data isolation, plus the transfer journey.

## CI (GitHub Actions)

The workflow file is at `.github/workflows/ci.yml` and defines separate API, UI, and E2E jobs. It runs on `push`, `pull_request`, and can be manually dispatched.

To run selectively via the GitHub UI `Run workflow` button, set `run` to `api`, `ui`, `e2e`, or `all`. The `web` option runs both UI and E2E jobs. Mutating tests are excluded by default; enable `include_mutating` to include them in API and E2E runs.

## Known caveats

- ParaBank is a public demo application; test data may reset and some endpoints are intentionally limited. Tests use assertions that tolerate expected demo behavior where appropriate (schema validation, numeric checks rather than strict business logic values).
- ParaBank's documented API login accepts the password in the URL path, and its customer-update endpoint accepts the password in query parameters. The API-only fixture uses these only with the public demo credentials; do not use these endpoints with private credentials because URLs can be recorded in server and proxy logs.
- Position history is currently a known demo API failure: the documented endpoint returns HTTP 400 even for an existing position. Its test is marked as an expected failure so the rest of the suite can continue.
- Global administration operations (`cleanDB`, `initializeDB`, `setParameter`, and JMS listener controls) are not run against the shared public demo; they require an isolated ParaBank instance.

### Test data cleanup caveats

- ParaBank (the chosen demo app) does not expose a public admin API to delete customers or accounts. This means tests that create data (customers, accounts, transfers) cannot reliably remove that data via a supported server-side endpoint.
- Some consequences:
	- `CustomerSetup` attempts an API `DELETE /customers/{id}` and reports unsupported deletion, but for ParaBank that endpoint typically does not exist.
	- The framework includes a web-based registration fallback when the API does not expose customer creation. The web fallback also cannot delete the account after creation because the UI provides no bulk or admin deletion capability.
	- Over time test-created accounts persist in the public demo instance until the service resets its demo data (which is out of test control). This is expected for public demo apps and not a framework bug.

- Why this happens:
	- Demo/public sites often intentionally limit destructive operations or administrative APIs to prevent misuse. They may also reset or seed data on a schedule rather than exposing deletion endpoints.
	- Security concerns: allowing arbitrary deletion via public endpoints could be abused, so delete/admin APIs are normally restricted to privileged environments.

- How the framework handles it:
	- Best-effort deletion: the customer setup fixture calls API deletion when available and treats unsupported deletion as an expected limitation.
	- Isolation by construction: the customer factory uses unique usernames so created accounts are unlikely to collide.
	- Tests clean up when possible and otherwise assert properties that don't rely on deletion (e.g., uniqueness, idempotency, or expected error codes).

- Recommended mitigations for real projects or when you control the test environment:
	- Use a dedicated test environment or sandbox where you have admin APIs (or database access) to tear down test data.
	- Ask the application owners for a test-only admin endpoint or a scheduled sandbox reset policy you can trigger from CI.
	- Use short-lived test resources (unique naming, TTLs) and rotate or namespace them to avoid collisions and keep test environments predictable.


## Optional: Mobile design (brief)

To add Android/iOS tests (Appium or WebDriver-based), the framework would:

- Reuse `config/regions/*.json` for region-specific data (server endpoints, credentials, locales).
- Add a `mobile/` test folder with Appium client wrappers that reuse shared utilities (e.g., `ApiClient`) for test data setup.
- Extend CI to spawn device emulators (or use cloud device farms) and run mobile jobs in parallel with API/Web jobs.

