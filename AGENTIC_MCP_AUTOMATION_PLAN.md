# Agentic UI and API Automation: Implementation Plan

## Goal

Build a small, safe, interview-ready demonstration of an AI agent using MCP tools to explore a web UI and call APIs, while keeping the existing Playwright test suite deterministic and suitable for CI.

The project already has separate UI and API suites, a shared `ApiClient`, region configuration, and CI jobs. See `tests/web/`, `tests/api/`, `src/apiClient.ts`, `src/regionConfig.ts`, and `.github/workflows/ci.yml`.

## Core distinction

- **Playwright tests** are scripts with explicit steps and assertions.
- **MCP** is a protocol for exposing tools and context to an MCP-compatible client.
- **Agentic automation** is an AI agent choosing among available tools to reach a goal.

Adding MCP does not automatically make existing tests agentic. The agent demo will be a separate, opt-in capability; conventional tests remain the source of truth for repeatable CI results.

## Learning and implementation sequence

### Phase 1 — Finish the TypeScript foundations

Continue the beginner lessons before building the agent:

- Function inputs, outputs, optional and default parameters.
- Types, type inference, object types, and unions.
- `async`/`await`, Promises, and error handling.
- Imports, exports, and reading existing project code.

**Exit check:** Explain a function signature and follow an awaited result from call to use.

### Phase 2 — Establish safe deterministic baselines

- Review existing test coverage so new examples do not duplicate current login, account retrieval, invalid-payload, or idempotency checks.
- Add any new UI/API examples as ordinary deterministic tests first, with one clear behavior and explicit assertions.
- Keep test setup, actions, and assertions understandable before introducing AI.
- Record known limits of the public ParaBank demo.

**Exit check:** The chosen scenarios can be run and understood without an AI agent.

### Phase 3 — Choose the MCP boundary

Decide and document the client and server arrangement before adding dependencies:

- Use an established Playwright MCP server for browser interaction where it fits.
- Expose API actions separately through a small MCP server or narrowly scoped tools that wrap the existing `ApiClient`.
- Avoid exposing arbitrary shell commands, unrestricted HTTP requests, or general-purpose code execution.
- Keep MCP configuration and credentials out of committed files; use local environment configuration or the client’s secure secret mechanism.

**Exit check:** A short architecture note identifies the MCP client, servers, tools, allowed hosts, and where credentials are held.

### Phase 4 — Build a read-only UI agent prototype

- Restrict browser navigation to the selected test host.
- Give the agent a bounded, observable goal, such as locating the account overview and reporting visible headings.
- Limit available actions, steps, and runtime.
- Capture a sanitized action trace so a reviewer can see what the agent decided and what the browser did.
- Verify important outcomes with deterministic Playwright assertions; do not treat the model’s self-reported success as proof.

**Exit check:** The same goal completes within the configured limits, and a missing expected UI condition is reported as a failure.

### Phase 5 — Add read-only API tools

- Start with safe operations, such as retrieving a known demo account.
- Validate inputs, restrict endpoint paths and methods, and return only fields needed for the task.
- Keep HTTP status and response data visible to deterministic checks.
- Do not let the agent invent arbitrary URLs or forward credentials to the model.

**Exit check:** The agent can request an allowed API lookup, while a disallowed method or path is rejected.

### Phase 6 — Demonstrate a combined UI/API workflow

- Let the agent use approved API and browser tools toward one bounded goal.
- Keep the business checks explicit and independently verifiable.
- Demonstrate a failure case as well as a success case.
- Separate agent observations from test assertions in the output.

**Exit check:** A reviewer can trace the goal, tool calls, observations, and deterministic verification.

### Phase 7 — Safety, reliability, and CI boundaries

- Treat page text and API content as untrusted input; they must not expand the agent’s permissions.
- Use a host allowlist, least-privilege tools, step/time limits, redacted logs, and clear failure reporting.
- Initially run agent demos manually or in a separate opt-in workflow, not in the required deterministic CI path.
- Never run write or destructive actions against production or an uncontrolled public demo.
- Avoid sending passwords, tokens, personal data, or other sensitive values to an external model.

**Exit check:** Document the risks, controls, and conditions required before enabling any write operation or CI execution.

### Phase 8 — Make it interview-ready

Prepare:

- A concise architecture diagram showing the agent, MCP boundary, Playwright/browser, API tools, and deterministic assertions.
- A README section with prerequisites, setup, safe configuration, and exact demo commands.
- A short successful run and a deliberate failure run.
- A clear explanation of why the agent prototype is separate from the normal test suite.
- A short discussion of limitations, security controls, flakiness, and possible next steps.

**Exit check:** The demo can be run from a clean checkout and explained in a few minutes without relying on hidden local state.

## Important constraint: current demo environment

The repository README describes ParaBank as a public demo and notes that test-created data can persist because supported cleanup is unavailable. Therefore:

- Keep the initial agentic UI and API tools read-only.
- Do not have the agent create customers, transfer funds, or perform other mutations against the public demo.
- If a write-capable demonstration is needed, first use a controlled sandbox or local mock application with disposable data and reliable cleanup.

## Definition of done

- Existing deterministic UI/API tests continue to run independently.
- The MCP/agent demo is isolated, opt-in, documented, and constrained to an approved test environment.
- UI and API tool use is visible and auditable, with sensitive data redacted.
- Outcomes are verified with explicit checks rather than the AI’s narrative alone.
- The interview demo includes setup, success, failure, and a concise explanation of tradeoffs.
