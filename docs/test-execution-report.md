# Toolshop Release 2.4 Test Execution Report

## 1. Execution Summary

The Toolshop Release 2.4 capstone automated test suite was executed against the configured live Toolshop website and REST API using Playwright.

### Primary execution result

- Total discovered Playwright tests: **20**
- Passed: **20**
- Failed: **0**
- Skipped: **0**
- Workers: **1**
- Test files: **17**
- Browser project: Chromium

The primary result is the final full-suite execution using one worker. All 20 tests passed, including the TS-01 combined search, category and price filtering test and the TS-04 API price-filtering and boundary tests.

The test inventory consists of:

| Test group | Test cases |
|---|---:|
| API tests | 13 |
| UI tests | 6 |
| Smoke tests | 1 |
| **Total** | **20** |

### Supporting execution history

- Fresh-clone full-suite run from merged `main`, using 2 workers: 20 passed, 0 failed.
- Full suite using 4 workers: 19 passed, 1 failed.
- Isolated UI price-sort test using 1 worker: 1 passed.
- Final full suite using 1 worker: 20 passed, 0 failed.

The four-worker failure occurred in the UI price-sort test. The test subsequently passed in isolation and in the successful full-suite runs. Its root cause remains unconfirmed. This is recorded as a test-reliability observation, not a confirmed application defect.

Passing automated tests do not establish that every planned requirement has been validated.

## 2. Test Execution Results

### 2.1 API tests

| Test area | Result |
|---|---|
| Category filtering | Passed |
| Combined category and price filtering | Passed |
| Reversed price range | Passed |
| Pagination | Passed |
| Price range filtering | Passed |
| Price range boundaries | Passed |
| Search without a query | Passed |
| Search with no matching products | Passed |
| Product search | Passed |
| Name sorting, ascending and descending | Passed |
| Price sorting, ascending and descending | Passed |

**API result: 13 test cases passed.**

The API tests cover product search, category filtering, price filtering, sorting, pagination and selected input-handling cases.

The API combined-filter test verifies category and price filtering together. It does not verify search combined with category and price filtering. That three-filter combination is covered separately by the TS-01 UI test.

The API price-filtering and exact inclusive boundary checks provide automated evidence for TS-04.

### 2.2 UI tests

| Test area | Result |
|---|---|
| Category filtering | Passed |
| Price filtering | Passed |
| Price sorting, ascending and descending | Passed |
| Product search | Passed |
| Name sorting, ascending and descending | Passed |
| TS-01: Combined search, category and price filtering | Passed |

**UI result: 6 test cases passed.**

The UI price-filtering test passed, but exact UI minimum and maximum boundary validation remains outstanding under TS-03. Passing the general UI price-filtering test does not establish that the UI handles both exact boundaries correctly.

The TS-01 test verifies the following combination:

- Search term: `hammer`
- Category: `Hammer`
- Minimum price: $10
- Maximum price: $20

The test checks that:

- At least one product is displayed.
- Every displayed product name contains `hammer`, without case sensitivity.
- Every displayed product price is between $10 and $20, inclusive.
- Each displayed product belongs to the Hammer category, verified through the product API.

The test initially experienced a timeout while waiting for the catalogue to update after the price slider changed. The polling timeout was increased to 15 seconds to accommodate the asynchronous catalogue update. TS-01 subsequently passed in its targeted execution and in the full-suite runs.

This successful scenario does not establish that every possible search and category combination works correctly.

### 2.3 Smoke test

| Test | Result |
|---|---|
| Toolshop home page loads successfully | Passed |

**Smoke test result: 1 test passed.**

The smoke test confirms that the home page responds successfully. It is a basic availability check, not evidence that the individual search and filtering requirements work correctly.

### 2.4 Playwright execution history

| Execution | Checkout / scope | Workers | Result | Use in this report |
|---|---|---:|---|---|
| Full suite | Existing working copy | 1 | 20 passed, 0 failed | **Primary execution result** |
| Full suite | Fresh clone of merged `main` | 2 | 20 passed, 0 failed | Supporting evidence |
| Full suite | Existing working copy | 4 | 19 passed, 1 failed | Reliability observation |
| UI price-sort test (isolated) | Existing working copy | 1 | 1 passed | Diagnostic evidence |

The UI price-sort test failed during the four-worker run but passed in isolation and in the subsequent successful full-suite runs. This indicates an intermittent test-run issue, but the available evidence does not establish its root cause. It should not be treated as a confirmed application defect, and the available evidence does not prove that worker concurrency was definitively responsible.

**Primary verified result:** All 20 tests passed in the final full-suite execution using one worker.

## 3. Scenario-Level Coverage Assessment

The following table maps the 23 scenarios in the updated test plan to the current execution evidence.

The **Execution status** column uses the classifications recorded in the test plan. The separate **Coverage assessment** describes how much of the expected behaviour is supported by the available evidence.

A scenario may be manually tested or partially automated without being fully covered.

- **Covered:** The principal expected behaviour has been validated.
- **Partial:** Important aspects or combinations remain unverified.
- **Not covered:** There is insufficient evidence to establish that the scenario has been validated.

| Scenario | Execution status (per test plan) | Coverage assessment | Current evidence or remaining work |
|---|---|---|---|
| TS-01: End-to-end search and filter accuracy | Partially automated | Partial | Automated UI test verifies search `hammer`, Hammer category and inclusive $10–$20 price filtering. It checks displayed product names and prices and verifies categories through the API. The Hand Saw and `saw` combination remains unresolved. |
| TS-02: API search accuracy | Partially automated | Partial | API search verifies returned product names against the search term. Dedicated coverage for all confirmed case, whitespace and partial-match rules remains incomplete. |
| TS-03: UI price range boundaries | Skipped | Not covered | General UI price filtering passed, but exact UI minimum and maximum boundary checks have not been executed. The automated API boundary checks belong to TS-04 and do not establish UI boundary coverage. |
| TS-04: API price filtering and boundaries | Automated | Covered | API tests verify that returned product prices fall within the requested range. `tests/api-price-boundaries.spec.ts` checks the exact minimum and maximum boundary values (12.01 and 14.15), confirms that boundary-priced products are included, and checks that returned prices remain within the inclusive range. |
| TS-05: Search using a full product name | Manually tested | Partial | Manual exploration found that a full product-name search did not return the expected product. This remains an unresolved observation requiring reproduction against the confirmed target environment. |
| TS-06: Search using a partial product name | Partially automated | Partial | UI search uses `saw` and verifies matching product names. Additional partial-name cases are needed to validate the full search requirement. |
| TS-07: Case-insensitive search | Manually tested | Partial | Manual checks provide exploratory evidence, but a systematic comparison of lowercase, uppercase and mixed-case inputs is not automated. |
| TS-08: Search with no matching products | Partially automated | Partial | API test verifies an empty result. The UI no-results message has not been validated by an automated test. |
| TS-09: Category filtering | Automated | Covered | API category filtering and UI category filtering are automated. |
| TS-10: Search and category combination | Partially automated | Partial | TS-01 verifies search and category filters together for Hammer. The previously observed Hand Saw and `saw` behaviour still requires validation against the confirmed target environment. |
| TS-11: Sorting by product name | Partially automated | Partial | API and UI tests check ascending and descending name order on returned results. Global ordering across all matching results still needs validation. |
| TS-12: Sorting by price | Partially automated | Partial | API and UI tests check ascending and descending price order on returned results. Global ordering across all matching results still needs validation. |
| TS-13: Sorting with active filters | Skipped | Not covered | Sorting and filtering are tested separately, but sorting while filters remain active has not been validated. |
| TS-14: Multiple category selection | Skipped | Not covered | Multiple-category behaviour has not been validated. The expected behaviour remains unconfirmed. |
| TS-15: Invalid price range | Partially automated | Partial | API test checks a reversed price range. The expected validation behaviour remains unconfirmed; negative and nonnumeric inputs have not been tested. |
| TS-16: Empty search input | Manually tested | Partial | Manual exploration has been performed, but the confirmed requirement that an empty search should display the full catalogue still needs reliable validation against the target environment. |
| TS-17: Pagination after search or filter changes | Skipped | Not covered | The pagination test checks consecutive pages, not navigation to a later page followed by changing search or filter criteria. |
| TS-18: Pagination completeness | Partially automated | Partial | API pagination test checks pagination metadata and the first two pages for duplicate records. Full catalogue completeness has not been established. |
| TS-19: Catalogue changes | Skipped | Not covered | No controlled catalogue-change test has been performed. |
| TS-20: Performance of search and filtering | Skipped | Not covered | The Product Owner confirmed an approximate 2-second target under normal conditions. No formal timing assessment has been performed. |
| TS-21: API or network failure | Skipped | Not covered | Failed requests and network interruptions have not been tested. |
| TS-22: API search with invalid or missing query | Partially automated | Partial | Missing `q` is tested and returns HTTP 200 with an empty result. The API documentation identifies `q` as required, but the exact validation response remains unspecified. |
| TS-23: Active filter and sort visibility | Skipped | Not covered | The visibility and clarity of active filters and sorting selections have not been systematically validated. |

**Coverage interpretation:** The primary full-suite execution contained 20 Playwright test cases and all 20 passed. Test-case counts are execution results, not counts of completed test-plan scenarios. Some test cases contribute evidence to more than one scenario, while some scenarios remain partially covered or are manually tested rather than automated.

The Product Owner's clarifications define expected behaviour, but they do not constitute test evidence. A requirement should only be considered validated after the relevant test has been executed successfully.

## 4. Additional Validation

| Check | Result |
|---|---|
| TypeScript compilation using `npx tsc --noEmit` | Passed |
| API connectivity using `npm run check` | HTTP 200, passed |

The TypeScript compiler completed without reporting errors.

The API connectivity check confirmed that the configured API was reachable and returned HTTP 200. This is a connectivity check and does not independently validate all API functionality.

## 5. Test Environment

- **Application:** Practice Software Testing Toolshop
- **Website:** https://practicesoftwaretesting.com
- **API:** https://api.practicesoftwaretesting.com
- **Automation framework:** Playwright
- **Language:** TypeScript
- **Browser project:** Chromium
- **Runtime:** Node.js v22.13.1
- **Operating environment:** Windows development machine

The application and API are live environments. Product availability, product prices and catalogue data may change between executions.

The tests use dynamically discovered product and category data where appropriate to reduce dependence on fixed product IDs and product counts.

### Environment limitation

The assignment targets Release 2.4, but the available website displayed inconsistent version information during manual exploration:

- Browser page title: v5.0
- Website footer: v2.5

No separate Release 2.4 environment has been provided. The Product Owner must confirm whether the available live environment is suitable for assessing the target release.

## 6. Observations and Risks

The following observations require attention. They are not automatically classified as confirmed defects because the expected behaviour or target environment needs confirmation.

### OBS-01: Application version mismatch

The capstone targets Release 2.4, but the live website displayed inconsistent version information during exploration:

- Browser page title: v5.0
- Website footer: v2.5

**Risk:** Tests may be executing against an environment that does not correspond to the target release.

**Action:** Confirm the correct test environment and release version with the Product Owner before making a final release recommendation.

### OBS-02: Search and category combination

The Product Owner confirmed that search, category and price filters must work together.

During manual exploration, searching for `saw` while the Hand Saw category was selected displayed Circular Saw as well as Wood Saw.

An API exploration also showed that adding the category parameter to the search endpoint did not restrict the returned search results.

**Expected behaviour:** Search results should satisfy the selected category and search criteria together. When a price range is also selected, returned products should satisfy all three criteria.

**Observed behaviour:** The manual UI and API exploration did not appear to apply the search and category criteria together as expected.

**Additional test evidence:** The TS-01 automated UI test successfully verified combined search, Hammer category and price filtering for the selected test data. This does not resolve the previously observed Hand Saw and `saw` behaviour.

**Risk:** Users may receive products that do not match their selected category and search criteria.

**Status:** Potential defect requiring reproduction against the confirmed Release 2.4 environment. The currently available website displays inconsistent version information, so the observation should not yet be treated as a confirmed Release 2.4 defect.

**Action:** Confirm the target environment and reproduce the original Hand Saw/search behaviour. Extend automated coverage to include that combination and record the actual results before assigning a confirmed defect status.

### OBS-03: Category filter state

During manual exploration, clearing the search also reset the selected category checkbox.

**Observed behaviour:** The selected category was cleared when the search input was cleared.

**Expected behaviour:** Not yet confirmed. The Product Owner has not specified whether selected categories should persist or reset when the search is cleared.

**Risk:** Users may lose their selected filters unexpectedly, depending on the intended filter interaction.

**Status:** Open observation. Not classified as a confirmed defect.

**Action:** Request clarification on filter persistence and reset behaviour. Once confirmed, add a test to verify the agreed behaviour.

### OBS-04: Search without a query

The API returned HTTP 200 with an empty result when the search endpoint was called without the required `q` query parameter.

**Documented behaviour:** The API documentation identifies `q` as a required parameter.

**Observed behaviour:** The endpoint accepted the request and returned an empty result instead of rejecting the missing parameter.

**Risk:** Clients may receive a response that does not clearly communicate that a required parameter is missing.

**Status:** Open API contract observation. The exact expected HTTP status and error response have not been confirmed.

**Action:** Verify the documented validation response or request clarification from the API owner. Update the test to assert the confirmed response rather than assuming a particular status code.

### OBS-05: Reversed price range

The API returned HTTP 200 with an empty result when a reversed price range was submitted.

**Observed behaviour:** A request with a minimum price greater than the maximum price returned an empty result instead of a validation error.

**Expected behaviour:** Not yet confirmed. The Product Owner confirmed that valid price range boundaries are inclusive but did not specify how reversed ranges should be handled.

**Risk:** Invalid price input may not be communicated clearly to API consumers.

**Status:** Open API validation observation. Not classified as a confirmed defect.

**Action:** Confirm whether reversed ranges should return an empty result or a validation response. Add tests for the agreed behaviour, including negative and nonnumeric price inputs where supported.

## 7. Test Limitations

- The live product catalogue can change between test runs.
- API filtering checks operate on the data returned by the relevant API response.
- Product IDs and category IDs are discovered dynamically where appropriate.
- TS-03, UI price range boundaries, remains unvalidated. The general UI price-filtering test passed, but exact UI minimum and maximum boundary checks have not been executed.
- TS-04, API price filtering and boundaries, has automated coverage for inclusive minimum and maximum price boundaries.
- TS-01 verifies one combined search, category and price scenario using the Hammer category. The previously observed Hand Saw and `saw` behaviour still requires validation.
- Search case sensitivity, partial matching and whitespace handling still need dedicated automated validation.
- Empty search behaviour has been manually explored, but the confirmed requirement that it should display the full catalogue still needs reliable validation.
- Sorting tests check returned results but do not establish global ordering across all matching results.
- Pagination testing currently covers consecutive pages, not pagination after changing search or filter criteria.
- The Product Owner's approximate 2-second performance target has not yet been measured.
- Network failure, catalogue-change and formal error-handling scenarios remain outstanding.
- The expected behaviour for category persistence, multiple category selection and invalid price ranges remains unconfirmed.
- Automated coverage does not replace manual exploratory testing.
- The current results do not establish that every Release 2.4 requirement has been met.
- The target release environment has not yet been confirmed.
- The four-worker full-suite run produced one intermittent UI price-sort failure. Subsequent runs passed, but the failure's root cause remains unconfirmed.

## 8. Release Recommendation

**Recommendation: HOLD pending further validation.**

All 20 tests in the primary full-suite execution passed using one worker, including the TS-01 combined-filter test and the TS-04 API price-filtering and boundary tests. The supporting fresh-clone run also passed all 20 tests using two workers. TypeScript compilation and the API connectivity check completed successfully.

However, these results do not provide sufficient evidence for unconditional release approval. Several planned requirements have not yet been fully tested, and the target environment remains uncertain.

The main outstanding concerns are:

1. **Target environment:** The available website displays inconsistent version information. The Product Owner must confirm whether it is suitable for assessing Release 2.4.
2. **Combined filtering:** TS-01 verifies search, category and price filtering together for the Hammer category. The previously observed Hand Saw/search behaviour still requires reproduction and validation.
3. **Search behaviour:** Case-insensitive matching, partial matching, whitespace handling, special characters and empty search behaviour need dedicated validation.
4. **UI price boundaries:** TS-03 has not been validated. The general UI price-filtering test passed, but exact UI boundary checks remain outstanding.
5. **Sorting:** Current tests check returned results but do not establish that sorting applies across all matching results.
6. **Performance:** The approximate 2-second target for search and filtering has not been measured.
7. **Error handling and pagination:** Network failures, invalid inputs and pagination after search or filter changes need further testing.
8. **Test reliability:** The four-worker UI price-sort failure remains unexplained, even though the isolated test and later full-suite runs passed.

Additional clarification is still needed for category persistence, multiple category selection and the expected handling of reversed price ranges and missing search parameters.

The next step is to validate the outstanding requirements against the confirmed target environment and add or update the relevant tests. The primary full-suite execution includes TS-01 and TS-04 and passed all 20 tests.

The current evidence supports continued testing, but not unconditional release approval. The recommendation remains **HOLD** until the outstanding validation work and environment concerns have been addressed.

## 9. Conclusion

The final full-suite execution using one worker passed all 20 discovered Playwright tests, with no failures or skipped tests. This is the primary execution result reported here. A supporting fresh-clone run of the merged `main` branch also passed all 20 tests using two workers.

A separate four-worker run produced 19 passes and one intermittent UI price-sort failure. The isolated price-sort test passed, but the root cause of the earlier failure remains unconfirmed.

TypeScript compilation completed successfully, and the API connectivity check returned HTTP 200.

The tests provide evidence for API search, category filtering, price filtering, sorting and pagination. TS-01 adds evidence that search, category and price filters can work together for the Hammer category. TS-04 provides automated evidence for API price filtering and inclusive minimum and maximum price boundaries.

TS-03, which covers UI price boundaries, remains unvalidated. The general UI price-filtering test passed, but exact UI boundary behaviour has not been established.

Passing tests do not establish that all 23 planned scenarios or the confirmed Product Owner requirements have been validated. The original Hand Saw/search observation still requires investigation.

Important gaps remain in search edge cases, global sorting, empty-search validation and performance measurement. The available live environment also needs to be confirmed as suitable for Release 2.4.

The observations recorded during testing distinguish actual behaviour from requirements that remain unconfirmed. Further testing should use the confirmed target environment and the agreed expected behaviours.

The current release recommendation remains **HOLD** until the outstanding validation work and environment concerns have been addressed.