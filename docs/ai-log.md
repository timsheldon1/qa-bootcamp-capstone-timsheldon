# AI Usage Log

## 1. How AI Was Used

AI was used as a supporting tool during the Toolshop Release 2.4 QA capstone.

The main uses were:

- Reviewing the test plan and identifying missing scenarios.
- Helping translate testing requirements into Playwright and TypeScript tests.
- Reviewing API and UI test logic.
- Investigating test failures and suggesting possible causes.
- Improving test reliability without weakening assertions.
- Reviewing test documentation and identifying missing submission deliverables.

AI-generated suggestions were reviewed and tested before being accepted. Final testing decisions remained based on observed application behaviour, API responses, and the capstone requirements.

## 2. AI-Assisted Code Reviews and Changes

### Example 1: Dynamic API category test data

**Task:** Test whether the API returns products belonging to a selected category.

**AI suggestion:** Retrieve categories from the API, find the required category by name, and use its returned ID when requesting products.

**Change made:** The category test was written to retrieve the category dynamically rather than use a hard-coded category ID.

**Why this was accepted:** The live catalogue can change. Dynamic discovery makes the test less dependent on fixed identifiers.

**Verification:** The category API test passed during the Playwright test run.

### Example 2: UI category filter validation

**Task:** Verify that selecting a category in the UI displays products belonging to that category.

**AI suggestion:** Compare product IDs displayed in the UI with product IDs returned by the API for the selected category.

**Change made:** The UI category test was updated to retrieve the category and expected product IDs through the API, then compare them with the product links displayed in the UI.

**Why this was accepted:** Comparing product IDs provides stronger validation than checking only whether a particular product name appears.

**Verification:** The revised test passed independently and in the complete test suite.

### Example 3: Handling asynchronous UI updates

**Task:** Investigate why the category filter test initially failed even though the category checkbox was selected.

**AI suggestion:** Use Playwright's `expect.poll()` to wait for the displayed product IDs to match the expected API results.

**Change made:** The test was updated to poll the UI results before making the final comparison.

**Why this was accepted:** The earlier assertion could run before the application had finished updating its product list. Waiting for the expected condition addresses the timing issue without removing the assertion.

**Verification:** The category test passed independently in 6.5 seconds and subsequently passed as part of the complete suite.

## 3. AI Error or Miss

**Issue:** The initial UI category filter test compared the displayed product IDs against the API response immediately after checking the category checkbox.

**What happened:** The test failed because the UI still displayed products from the general catalogue, even though the category checkbox was selected.

**AI's initial limitation:** The suggested implementation did not adequately account for the asynchronous update of the UI. It assumed that selecting the checkbox meant the product list had already updated.

**How it was addressed:** The test was revised to use `expect.poll()` and wait until the displayed product IDs matched the expected category results.

**Lesson learned:** A successful interaction does not necessarily mean the application has completed the resulting state update. UI tests should wait for meaningful outcomes rather than assume that an action has finished all related processing.

## 4. New Testing Idea Suggested by AI

AI suggested extending the current tests with systematic boundary-value testing.

For the price filter, this could include:

- Products exactly at the minimum price.
- Products exactly at the maximum price.
- Products just below the minimum.
- Products just above the maximum.
- Equal minimum and maximum values.
- Reversed price ranges.

This would help identify boundary-condition defects that ordinary valid-range tests might miss.

**Status:** Proposed for further investigation. Expected behaviour for boundary cases should first be confirmed against the requirements or with the Product Owner.

## 5. Human Review and Verification

AI suggestions were not treated as proof that a feature worked.

Verification was performed using:

- API responses from the live Toolshop API.
- Manual exploration of the Toolshop UI.
- Playwright automated test execution.
- TypeScript compilation checks.
- Review of test failures and application behaviour.

Where expected behaviour was not clearly defined, observations were recorded as assumptions or questions for the Product Owner rather than automatically classified as defects.

## 6. Final Validation Evidence

The latest complete local validation produced the following results:

| Validation | Result |
|---|---|
| Playwright test suite | 18 passed |
| TypeScript compilation (`npx tsc --noEmit`) | Passed |
| UI category filter test | Passed independently |
| API connectivity check | HTTP 200 |

These results reflect the latest recorded local execution.

## 7. Responsible AI Use

AI was used to support test design, code review, debugging, and documentation.

The following practices were maintained:

- Reviewed generated code before using it.
- Ran tests to verify suggested changes.
- Did not remove meaningful assertions simply to make tests pass.
- Avoided hard-coded product IDs and catalogue counts where dynamic discovery was appropriate.
- Distinguished observed behaviour from confirmed requirements.
- Did not include credentials or secrets in the AI usage log.

AI supported the work, but the test design decisions, verification, interpretation of results, and final QA conclusions remained the responsibility of the tester.
