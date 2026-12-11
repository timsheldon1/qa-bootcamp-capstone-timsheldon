# Automation Selection: Toolshop Release 2.4

## 1. Selection approach

Automation candidates were selected based on repeatability, stability, business importance and regression value.

Priority was given to core product search, category filtering, price filtering and sorting because incorrect results could directly affect product discovery and purchasing decisions.

UI automation was selected where the behaviour needed to be verified from the shopper's perspective. API automation was selected where responses could be checked directly and repeatably.

Exploratory scenarios, unstable behaviour and requirements without confirmed expected results were kept for manual testing until further clarification was available.

## 2. Implemented automation scenarios

The current Playwright suite contains 20 tests across 17 files. The primary full-suite execution passed all 20 tests.

| Scenario | Test layer | Reason for selection |
|---|---|---|
| Product search | UI | Verifies that shoppers can search for products and that displayed product names match the search term. |
| Category filtering | UI | Checks that displayed products belong to the selected category. |
| Price filtering | UI | Verifies that displayed products respect the selected maximum price. |
| Combined search, category and price filtering (TS-01) | UI | Protects an important customer journey by checking that displayed products satisfy all three selected criteria. |
| Product search | API | Provides repeatable verification that the search endpoint returns matching products. |
| Category filtering | API | Checks that API results belong to the requested category. |
| Price filtering and inclusive boundaries (TS-04) | API | Verifies that returned prices fall within the requested range, including the exact minimum and maximum. |
| Combined category and price filtering | API | Checks that both filtering parameters are applied to the returned products. |
| Sorting by name and price | UI and API | Verifies ascending and descending ordering and protects against sorting regressions. |
| Search with no matching products | API | Checks that an unmatched query does not return unrelated products. |
| Missing search query | API | Checks how the API responds when its required search parameter is omitted. |
| Pagination | API | Checks pagination metadata and records across the first pages. |
| Invalid price range | API | Records the API response to a reversed price range as an exploratory validation check. |

The suite also includes a home-page smoke test to check basic application availability.

## 3. Additional automation priorities

The following scenarios need further automation or expanded coverage:

| Priority | Scenario | Reason |
|---:|---|---|
| 1 | TS-10: Search combined with category filtering | Extend combined-filter coverage and investigate the previously observed Hand Saw and `saw` behaviour. |
| 2 | TS-13: Sorting with active filters | Verify that sorting preserves all products matching the active criteria. |
| 3 | TS-17: Pagination after search or filter changes | Verify that changing criteria updates the results and pagination correctly. |
| 4 | TS-18: Pagination completeness | Extend checks beyond the first pages to detect missing or duplicated products. |
| 5 | TS-07: Case-insensitive search | Add dedicated coverage for lower-, upper- and mixed-case search terms. |
| 6 | TS-06: Partial product-name search | Verify partial matching across different positions in product names. |

These priorities should be implemented against the confirmed target application version and reliable test data.

## 4. Scenarios retained for manual testing

**TS-03: UI price range boundaries**

The UI boundary scenario remains manual because the existing exact inclusive-boundary automation is implemented at the API layer. UI-specific boundary behaviour still needs separate verification.

**TS-14: Multiple category selection**

Kept exploratory because the expected behaviour for selecting multiple categories has not been confirmed.

**TS-15: Invalid price range**

The API response is automated as an exploratory check, but the expected validation behaviour is not fully specified. UI validation also requires further investigation.

**TS-19: Catalogue changes**

Kept manual initially because the test depends on catalogue changes being available and requires careful handling of changing product data.

**TS-20: Performance**

Kept manual until reliable timing measurements and repeatable performance conditions are established.

**TS-21: API or network failure**

Kept manual because failure simulation and expected error-handling behaviour require further investigation.

**TS-22: Invalid or missing search query**

The missing-query API check is implemented. Additional invalid-value coverage remains exploratory because the exact validation response is unspecified.

**TS-23: Active filter and sort visibility**

Kept manual because it requires observation of the shopper-facing interface and usability assessment.

## 5. Execution evidence and limitations

The primary recorded full-suite execution passed all 20 tests:

- API tests: 13 passed.
- UI tests: 6 passed.
- Home-page smoke test: 1 passed.
- Failed: 0.
- Skipped: 0.

A separate four-worker run recorded one intermittent UI price-sort failure. The isolated test and subsequent full-suite executions passed. The root cause remains unconfirmed, so this is retained as a test-reliability observation rather than a confirmed application defect.

Passing automated tests do not establish that all 23 planned scenarios have been validated.

## 6. Selection outcome

The automation suite prioritises repeatable, high-value product discovery behaviour across UI and API layers.

The next most important automation candidate is TS-10, search combined with category filtering. It was not prioritised in the initial implementation because the observed behaviour requires further investigation against the confirmed target environment before a reliable regression test can be established.

Manual testing remains necessary for exploratory behaviour, unclear requirements, performance observations and usability checks.