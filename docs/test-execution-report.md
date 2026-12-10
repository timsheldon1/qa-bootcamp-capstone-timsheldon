# Toolshop Release 2.4 Test Execution Report

## 1. Execution Summary

The Toolshop Release 2.4 capstone automated test suite was executed against the configured live Toolshop website and REST API.

**Latest full-suite execution:** 10 December 2026

- Total Playwright tests: 19
- Passed: 19
- Failed: 0
- Skipped: 0
- Full-suite duration: 38.6 seconds
- Workers: 4

All 19 automated tests passed, including the TS-01 combined search, category and price filtering test.

TS-01 verifies the following combination:

- Search term: `hammer`
- Category: `Hammer`
- Minimum price: $10
- Maximum price: $20

The test checks the displayed product names and prices and verifies each displayed product's category through the API.

An earlier targeted execution of TS-01 also passed in 16.5 seconds. That result is supplementary evidence; the test is now included in the latest full-suite result.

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
| Search without a query | Passed |
| Search with no matching products | Passed |
| Product search | Passed |
| Name sorting, ascending and descending | Passed |
| Price sorting, ascending and descending | Passed |

**- API result: 12 test cases passed in the latest full-suite execution.**

The API tests cover product search, category filtering, price filtering, sorting, pagination and selected input-handling cases.

The combined category and price test verifies those two filters together. It does not verify search combined with category and price filtering.

### 2.2 UI tests

| Test area | Result |
|---|---|
| Category filtering | Passed |
| Price filtering | Passed |
| Price sorting, ascending and descending | Passed |
| Product search | Passed |
| Name sorting, ascending and descending | Passed |
| TS-01: Combined search, category and price filtering | Passed |

**Latest full-suite UI result: 6 test cases passed.**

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

The test initially experienced a timeout while waiting for the catalogue to update after the price slider changed. The polling timeout was increased to 15 seconds to accommodate the asynchronous catalogue update. TS-01 subsequently passed in both its targeted execution and the latest full-suite execution.

This successful scenario does not establish that every possible search and category combination works correctly.

### Final Playwright Execution

| Execution | Workers | Result |
|---|---:|---|
| Full suite | 4 | 19 passed, 1 failed |
| UI price-sort test (isolated) | 1 | 1 passed |
| Full suite | 1 | 20 passed |

**Observation:** The UI price-sort test failed during the four-worker full-suite run but passed when executed independently and during the subsequent one-worker full-suite run. The issue was not consistently reproducible. Its root cause remains unconfirmed.

**Final verified result:** All 20 tests passed with one worker.

### 2.3 Smoke test

| Test | Result |
|---|---|
| Toolshop home page loads successfully | Passed |

**- Smoke test result: 1 test passed in the latest full-suite execution.**

The smoke test confirms that the home page responds successfully. It is a basic availability check, not evidence that the individual search and filtering requirements work correctly.

## 3. Scenario-Level Coverage Assessment

The following table maps the 23 scenarios in the test plan to the current automated and exploratory testing evidence. Coverage is assessed against the expected behaviour clarified by the Product Owner.

A scenario is marked **Covered** only where the available tests exercise its principal expected behaviour. **Partial** means some aspects have been tested, but the complete expected behaviour has not been validated. **Not covered** means there is currently insufficient test evidence.

| Scenario | Coverage status | Current evidence or remaining work |
|---|---|---|
| TS-01: End-to-end search and filter accuracy | Covered | New targeted UI test verifies combined search, Hammer category and inclusive $10–$20 price filtering. All displayed products are checked, and their categories are verified through the API. The test passed in the targeted execution and the latest full-suite execution on 10 December 2026. |
| TS-02: API search accuracy | Partial | API search checks the response and verifies that returned product names match the search term. Case handling, spaces and other confirmed search rules need dedicated tests. |
| TS-03: Price range boundaries | Partial | API and UI price filtering are tested, but exact minimum and maximum boundary values have not been verified. The Product Owner confirmed that both boundaries are inclusive. |
| TS-04: API price filtering | Covered | API test checks that returned product prices fall within the requested range. Exact boundary cases remain outstanding under TS-03. |
| TS-05: Search using a full product name | Partial | Search is tested, but a dedicated full-product-name scenario has not been established. |
| TS-06: Search using a partial product name | Partial | UI search uses `saw` and verifies matching product names. Additional partial-name cases are needed to validate the full search requirement. |
| TS-07: Case-insensitive search | Not covered | Lowercase, uppercase and mixed-case searches have not been compared explicitly. |
| TS-08: Search with no matching products | Partial | API test verifies an empty result. The UI no-results message has not been validated by an automated test. |
| TS-09: Category filtering | Covered | API category filtering and UI category filtering are automated. |
| TS-10: Search and category combination | Partial | TS-01 verifies that search and category filters combine for the Hammer category. The previously observed Hand Saw and `saw` behaviour still requires validation against the confirmed target environment. |
| TS-11: Sorting by product name | Partial | API and UI tests check ascending and descending name order on returned results. The Product Owner requires sorting across all matching results, not only the visible page. |
| TS-12: Sorting by price | Partial | API and UI tests check ascending and descending price order on returned results. Global ordering across all matching results still needs validation. |
| TS-13: Sorting with active filters | Not covered | Sorting and filtering are tested separately, but sorting while filters remain active has not been validated. |
| TS-14: Multiple category selection | Not covered | Multiple-category behaviour has not been validated. The expected behaviour remains unconfirmed. |
| TS-15: Invalid price range | Partial | API test checks a reversed price range. The expected validation behaviour remains unconfirmed; negative and nonnumeric inputs have not been tested. |
| TS-16: Empty search input | Not covered | The Product Owner confirmed that an empty search must display the full catalogue. This behaviour has not been validated by an automated test. |
| TS-17: Pagination after search or filter changes | Not covered | The pagination test checks consecutive pages, not navigation to a later page followed by changing search or filter criteria. |
| TS-18: Pagination completeness | Partial | API pagination test checks pagination metadata and the first two pages for duplicate records. Full catalogue completeness has not been established. |
| TS-19: Catalogue changes | Not covered | No controlled catalogue-change test has been performed. |
| TS-20: Performance of search and filtering | Not covered | The Product Owner confirmed an approximate 2-second target under normal conditions. No formal timing assessment has been performed. |
| TS-21: API or network failure | Not covered | Failed requests and network interruptions have not been tested. |
| TS-22: API search with invalid or missing query | Partial | Missing `q` is tested and returns HTTP 200 with an empty result. The API documentation identifies `q` as required, but the exact validation response remains unspecified. |
| TS-23: Active filter and sort visibility | Not covered | The visibility and clarity of active filters and sorting selections have not been systematically validated. |

**Coverage interpretation:** The latest full-suite execution contained 19 Playwright test cases, including the new TS-01 combined-filter test. All 19 tests passed. Test-case counts are execution results, not counts of completed test-plan scenarios. Some test cases contribute evidence to more than one scenario, while some scenarios are only partially covered.

The Product Owner's clarifications define the expected behaviour, but they do not constitute test evidence. A requirement should only be considered validated after the relevant test has been executed successfully.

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

**Additional test evidence:** The new TS-01 automated UI test successfully verified combined search, Hammer category and price filtering for the selected test data. This does not resolve the previously observed Hand Saw and `saw` behaviour.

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
- Exact price-boundary behaviour has not been fully validated, although the Product Owner confirmed that boundaries must be inclusive.
- TS-01 verifies one combined search, category and price scenario using the Hammer category. The previously observed Hand Saw and `saw` behaviour still requires validation.
- Search case sensitivity, partial matching and whitespace handling still need dedicated automated validation.
- Empty search behaviour has not been automated, despite the confirmed requirement that it should display the full catalogue.
- Sorting tests check returned results but do not establish global ordering across all matching results.
- Pagination testing currently covers consecutive pages, not pagination after changing search or filter criteria.
- The Product Owner's approximate 2-second performance target has not yet been measured.
- Network failure, catalogue-change and formal error-handling scenarios remain outstanding.
- The expected behaviour for category persistence, multiple category selection and invalid price ranges remains unconfirmed.
- Automated coverage does not replace manual exploratory testing.
- The current results do not establish that every Release 2.4 requirement has been met.
- The target release environment has not yet been confirmed.

## 8. Release Recommendation

**Recommendation: HOLD pending further validation.**

All 19 tests in the latest full-suite execution passed, including TS-01. TypeScript compilation and the API connectivity check also completed successfully.

However, these results do not provide sufficient evidence for unconditional release approval. Several confirmed Product Owner requirements have not yet been fully tested, and the target environment remains uncertain.

The main outstanding concerns are:

1. **Target environment:** The available website displays inconsistent version information. The Product Owner must confirm whether it is suitable for assessing Release 2.4.
2. **Combined filtering:** TS-01 verifies search, category and price filtering together for the Hammer category. The previously observed Hand Saw/search behaviour still requires reproduction and validation.
3. **Search behaviour:** Case-insensitive matching, partial matching, whitespace handling, special characters and empty search behaviour need dedicated validation.
4. **Price boundaries:** Inclusive minimum and maximum boundaries have not been tested explicitly.
5. **Sorting:** Current tests check returned results but do not establish that sorting applies across all matching results.
6. **Performance:** The approximate 2-second target for search and filtering has not been measured.
7. **Error handling and pagination:** Network failures, invalid inputs and pagination after search or filter changes need further testing.

Additional clarification is still needed for category persistence, multiple category selection and the expected handling of reversed price ranges and missing search parameters.

The next step is to validate the outstanding requirements against the confirmed target environment and add or update the relevant tests. The latest full-suite execution already includes TS-01 and passed all 19 tests.

The current evidence supports continued testing, but not unconditional release approval. The recommendation remains **HOLD** until the outstanding requirements and environment concerns have been addressed.

## 9. Conclusion

The latest full-suite execution on 10 December 2026 passed all 19 recorded Playwright tests, including the TS-01 combined-filter test. The suite completed in 38.6 seconds using four workers, with no failures or skipped tests. TypeScript compilation completed successfully, and the API connectivity check returned HTTP 200.

The tests provide useful evidence for API search, category filtering, price filtering, sorting and pagination. The TS-01 test adds evidence that search, category and price filters can work together for the Hammer category.

However, passing tests do not establish that all 23 planned scenarios or the confirmed Product Owner requirements have been validated. The original Hand Saw/search observation still requires investigation.

Important gaps remain in search edge cases, inclusive price boundaries, global sorting, empty search behaviour and performance validation. The available live environment also needs to be confirmed as suitable for Release 2.4.

The observations recorded during testing distinguish actual behaviour from requirements that remain unconfirmed. Further testing should use the confirmed target environment and the agreed expected behaviours.

The current release recommendation remains **HOLD** until the outstanding validation work and environment concerns have been addressed.