# Case Study Overview

**Objective:** Demonstrate test planning, session management, and edge-case coverage for an e-commerce flow (Sauce Demo).

**Timebox:** ~60–90 minutes exercise.

## Assumptions
- Tests run with Playwright v1.57 and Node on Windows.
- App under test is https://www.saucedemo.com/ and supports the known test users.
- CI will run tests headlessly; local dev can use headed mode.

## High-level approach
1. Create a global setup that logs in once and saves `storageState.json` to preserve authenticated session across tests.
2. Use Page Object Model (`src/tests/pages`) to centralize actions.
3. Keep positive and negative scenarios separate and data-driven via `src/tests/data/`.
4. Keep tests deterministic and fast by navigating directly to authenticated pages when possible.

## Test scope and cases

- **Login (positive):** valid credentials navigate to `/inventory.html`.
- **Login (negative):** invalid credentials, empty submission, locked user (see `src/tests/specs/login.negative.test.ts`).
- **Add to Cart (positive):** add multiple items, verify cart count (uses saved session).
- **Add to Cart (negative):** try opening cart without authenticated session (should redirect to login).
- **Checkout (positive):** fill required fields and validate order confirmation.
- **Checkout (negative):** submit with empty required fields and invalid postal codes.

## Edge cases considered
- Concurrent tests reusing `storageState` (tests should be idempotent and not assume previous cart state).
- Long/invalid input values for checkout fields.
- Locked and disabled accounts.
- Network flakiness: use reasonable timeouts and retries for CI.

## Files changed/added
- `src/tests/fixtures/setupPlaywright.ts` — global setup to write `storageState.json`.
- `src/tests/config/playwright.config.ts` — uses `storageState` and `globalSetup`.
- `src/tests/data/credentials.json` — credentials for positive/negative tests.
- `src/tests/specs/login.negative.test.ts` — negative login tests.

## How to run locally

Install dependencies:
```bash
npm install
```

Run tests (headless):
```bash
npm test
```

Run in headed mode:
```bash
npm run test:headed
```

Open the HTML report after a run:
```bash
npm run test:report
```

## Deliverable / Submission
- Export this `CASE_STUDY.md` to PDF using your editor's Print → Save as PDF, or use `pandoc`:
```bash
pandoc CASE_STUDY.md -o CASE_STUDY.pdf
```

## Next steps (suggested)
- Add data-driven matrix tests for combinations of checkout inputs.
- Add CI job to run `npm test` and publish reports/artifacts.
