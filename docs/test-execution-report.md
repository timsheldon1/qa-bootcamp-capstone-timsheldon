# Toolshop Release 2.4 Test Execution Report

## 1. Execution Summary

The Toolshop Release 2.4 capstone automated test suite was executed against the configured live Toolshop website and REST API.

**Latest recorded full test execution:** 9 December 2026

| Metric | Result |
|---|---:|
| Total Playwright tests | 18 |
| Passed | 18 |
| Failed | 0 |
| Skipped | 0 |
| Overall automated test result | PASS |

The complete test suite finished successfully in approximately 12.8 seconds.

All 18 automated tests passed. However, the test plan contains 23 scenarios, and several scenarios are only partially covered or have not yet been executed. The overall automated test result should therefore not be interpreted as confirmation that all planned requirements have been validated.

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

**API result: 12 test cases passed.**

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

**UI result: 5 test cases passed.**

The UI tests verify the main search, category, price-filtering and sorting interactions. They do not yet cover every combination or edge case identified in the test plan.

### 2.3 Smoke test

| Test | Result |
|---|---|
| Toolshop home page loads successfully | Passed |

**Smoke test result: 1 test passed.**

The smoke test confirms that the home page responds successfully. It is a basic availability check, not evidence that the individual search and filtering requirements work correctly.

## 3. Scenario-Level Coverage Assessment

The following table maps the 23 scenarios in the test plan to the current automated and exploratory testing evidence.

A scenario is marked **Covered** only where the available tests exercise its principal expected behaviour. **Partial** means some aspects have been tested, but the complete scenario has not been validated.

| Scenario | Coverage status | Current evidence or remaining work |
|---|---|---|
| TS-01: End-to-end search and filter accuracy | Not covered | Category and price filtering are tested together through the API, but the full UI combination of search, category and price has not been automated. |
| TS-02: API search accuracy | Covered | API search test checks the response and verifies that returned product names match the search term. |
| TS-03: Price range boundaries | Partial | API and UI price filtering are tested, but exact minimum and maximum boundary cases have not been fully verified. |
| TS-04: API price filtering | Covered | API test checks that returned product prices fall within the requested range. |
| TS-05: Search using a full product name | Partial | Search is tested, but a dedicated full-product-name scenario has not been established. |
| TS-06: Search using a partial product name | Partial | UI search uses `saw` and verifies matching product names. Further explicit partial-name cases are still needed. |
| TS-07: Case-insensitive search | Not covered | Lowercase, uppercase and mixed-case searches have not been compared explicitly. |
| TS-08: Search with no matching products | Partial | API test verifies an empty result. The UI no-results message has not been validated by an automated test. |
| TS-09: Category filtering | Covered | API category filtering and UI category filtering are automated. |
| TS-10: Search and category combination | Not covered | Manual exploration identified a possible issue, but there is no automated test validating the combined behaviour. |
| TS-11: Sorting by product name | Covered | API and UI tests check ascending and descending name order. |
| TS-12: Sorting by price | Covered | API and UI tests check ascending and descending price order. |
| TS-13: Sorting with active filters | Not covered | Sorting and filtering are tested separately, but sorting while a filter remains active has not been validated. |
| TS-14: Multiple category selection | Not covered | Multiple-category behaviour has not been validated. |
| TS-15: Invalid price range | Partial | API test checks a reversed price range. Negative and nonnumeric input validation have not been tested. |
| TS-16: Empty search input | Not covered | Clearing a search was explored manually, but the complete empty-search behaviour has not been automated. |
| TS-17: Pagination after search or filter changes | Not covered | The pagination test checks consecutive pages, not navigation to a later page followed by changing search or filter criteria. |
| TS-18: Pagination completeness | Partial | API pagination test checks pagination metadata and the first two pages for duplicate records. Full catalogue completeness has not been established. |
| TS-19: Catalogue changes | Not covered | No controlled catalogue-change test has been performed. |
| TS-20: Performance of search and filtering | Not covered | No agreed performance target or formal timing assessment has been established. |
| TS-21: API or network failure | Not covered | Failed requests and network interruptions have not been tested. |
| TS-22: API search with invalid or missing query | Partial | Missing `q` is tested and returns HTTP 200 with an empty result. Other invalid query values and expected validation behaviour remain untested. |
| TS-23: Active filter and sort visibility | Not covered | The visibility and clarity of active filters and sorting selections have not been systematically validated. |

**Coverage interpretation:** The 18 Playwright test cases are execution results, not 18 completed test-plan scenarios. Some test cases contribute evidence to more than one scenario, while some scenarios are only partially covered.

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

The following observations require attention. They are not automatically classified as confirmed defects because the expected behaviour needs confirmation.

### OBS-01: Application version mismatch

The capstone targets Release 2.4, but the live website displayed inconsistent version information during exploration:

- Browser page title: v5.0
- Website footer: v2.5

**Risk:** Tests may be executing against an environment that does not correspond to the target release.

**Action:** Confirm the correct test environment and release version with the Product Owner before making a final release recommendation.

### OBS-02: Search and category combination

During manual exploration, searching for `saw` while the Hand Saw category was selected displayed Circular Saw as well as Wood Saw.

An API exploration also showed that adding the category parameter to the search endpoint did not restrict the returned search results.

**Risk:** Search and category filters may not work together as expected.

**Action:** Confirm whether combined search and category filtering is a requirement, and which API endpoint should support it. Add an automated test once the expected behaviour is confirmed.

### OBS-03: Category filter state

During manual exploration, clearing the search also reset the selected category checkbox.

**Risk:** Users may lose their selected filters when changing or clearing a search.

**Action:** Confirm the expected filter persistence and reset behaviour with the Product Owner.

### OBS-04: Search without a query

The API returned HTTP 200 with an empty result when the search endpoint was called without the required query parameter.

**Risk:** The response may not follow the documented API contract, which identifies the query parameter as required.

**Action:** Confirm whether the endpoint should reject missing parameters with a client error or handle them using another documented response.

### OBS-05: Reversed price range

The API returned HTTP 200 with an empty result for a reversed price range.

**Risk:** Invalid input may not be validated consistently.

**Action:** Confirm whether the expected behaviour is an empty result or a validation error.

## 7. Test Limitations

- The live product catalogue can change between test runs.
- API filtering checks operate on the data returned by the relevant API response.
- Product IDs and category IDs are discovered dynamically where appropriate.
- Some expected behaviours remain subject to Product Owner clarification.
- Exact price-boundary behaviour has not been fully validated.
- Combined search and filter behaviour has not been fully automated.
- Pagination testing currently covers consecutive pages, not pagination after changing search or filter criteria.
- Network failure, catalogue-change and formal performance scenarios remain outstanding.
- Automated coverage does not replace manual exploratory testing.
- The current results do not establish that every Release 2.4 requirement has been met.
- The target release environment has not yet been confirmed.

## 8. Release Recommendation

**Recommendation: HOLD pending clarification and further validation.**

All 18 automated tests passed, and the TypeScript compilation and API connectivity checks completed successfully.

However, passing automated tests do not provide sufficient evidence for unconditional release approval because important scenarios remain partially covered or untested.

The main outstanding concerns are:

1. Whether the available live environment is the correct target for Release 2.4.
2. Whether search and category filtering should work together.
3. Whether filters should persist when a search is cleared.
4. Whether missing search parameters and reversed price ranges should return validation errors.
5. Whether price boundaries, filtered sorting and pagination after criteria changes behave as expected.
6. Whether the application handles network failures and other important error conditions appropriately.

The Product Owner should clarify the expected behaviours and confirm the target environment before a final release decision is made.

After clarification, the relevant tests should be added or updated, executed again, and assessed against the agreed release criteria in the test plan.

## 9. Conclusion

The automated test suite currently passes all 18 recorded Playwright tests. The TypeScript compilation check also completes successfully, and the API connectivity check returns HTTP 200.

The current automation provides useful evidence for API search, category filtering, price filtering, sorting and pagination. However, some scenarios are only partially covered, and others have not yet been tested.

The manual observations also identify behaviours that require Product Owner clarification before they can be classified as defects.

The final release decision should be based on confirmed requirements, the correct target environment, outstanding scenario coverage and the outcome of further validation. The current recommendation remains **HOLD** until these matters are addressed.