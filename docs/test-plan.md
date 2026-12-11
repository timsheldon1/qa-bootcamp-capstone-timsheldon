# Toolshop Release 2.4 – Test Plan

## 1. Scope

The purpose of this test plan is to assess the product search, category filtering, price filtering and sorting functionality for Toolshop Release 2.4.

Testing will focus on whether shoppers can find products accurately, narrow down results using filters, sort products correctly and understand the results displayed.

The following areas are included:

| Feature | Testing focus |
|---|---|
| Product search | Full and partial product names, different letter cases and searches with no matches. |
| Search accuracy | Confirm that returned products match the search term and current catalogue. |
| Category filtering | Verify that selected categories display the correct products. |
| Price filtering | Verify minimum and maximum price boundaries and products within or outside the selected range. |
| Combined filters | Check that search, category and price filters work together correctly. |
| Sorting | Verify sorting by product name and price in ascending and descending order. |
| Pagination | Check that results and page position update correctly when search or filter criteria change. |
| Performance | Observe response times for search, filtering and sorting under normal conditions. |
| Input validation | Check empty searches, invalid price ranges and searches with no matching products. |
| Error handling | Check how the interface responds to API or network failures. |
| Interface clarity | Check whether active filters, sorting options and empty-result messages are understandable. |
| Catalogue changes | Verify that tests use current catalogue data rather than fixed product counts or IDs. |

Testing will combine manual UI exploration and API testing. High-priority scenarios will be selected for automation using TypeScript and Playwright.

The live Toolshop website and API will be used for testing because no separate Release 2.4 environment has been provided. However, the website displays inconsistent version information: the browser page title shows v5.0, while the footer shows v2.5. The assignment targets Release 2.4. The correct target environment must therefore be confirmed with the Product Owner before the test results can support final release approval.

## 2. Exclusions

The following areas are outside the current testing scope:

| Area | Reason for exclusion |
|---|---|
| User registration and authentication | Not part of the search, filtering and sorting requirements. |
| Shopping cart and checkout | Outside the feature being assessed. |
| Payment processing and refunds | Not relevant to the current feature scope. |
| Product administration | Testing product creation, editing and deletion is outside the shopper-facing functionality. Catalogue changes will only be considered where they affect search and filtering. |
| Full security and penetration testing | Requires a separate security assessment. |
| Extensive browser and device compatibility | Limited time and available test environments mean a full compatibility matrix is not practical. |
| Full accessibility audit | Outside the current assessment, although obvious usability issues will be recorded. |
| Load and stress testing | No load requirements or dedicated performance environment have been provided. |
| Advanced sorting tie-breaker rules | Exact ordering of products with identical names or prices will be deferred until the Product Owner confirms the expected behaviour. |

## 3. Assumptions and Product Owner Clarifications

The following behaviours have been confirmed by the Product Owner and will be treated as expected requirements during testing.

| No. | Area | Confirmed expected behaviour |
|---:|---|---|
| 1 | Case sensitivity | Search is case-insensitive. |
| 2 | Partial search | Partial matches anywhere in a product name should be returned. |
| 3 | Spaces | Leading and trailing spaces in search input should be ignored. |
| 4 | Empty search | An empty search should display the full catalogue. |
| 5 | Special characters | Special characters should be treated as plain text and should not break the application. |
| 6 | No results | A search with no matching products should display a clear no-results message. |
| 7 | Price boundaries | Minimum and maximum price boundaries are inclusive. |
| 8 | Combined filters | Search, category and price filters must work together. Results must satisfy all active criteria. |
| 9 | Sorting | Sorting must apply to all matching results, not only the products visible on the current page. |
| 10 | Performance | Search and filtering should take approximately two seconds under normal conditions. |

### Outstanding clarifications and assumptions

The following points have not yet been confirmed. They must remain assumptions or limitations until the Product Owner provides further guidance.

| No. | Unclear point | Current approach |
|---:|---|---|
| 1 | Sorting products with identical names or prices | Record the observed ordering. Do not classify different tie-breaker behaviour as a defect without an agreed rule. |
| 2 | Maximum search input length | Test reasonable input lengths and record any observed limitations. |
| 3 | Mobile and accessibility expectations | Record relevant observations, but do not treat unconfirmed expectations as release requirements. |
| 4 | Multiple category selection | Record the behaviour supported by the interface. The expected selection rule remains unconfirmed. |
| 5 | Filter application timing | Confirm whether filters should apply immediately or only after an Apply/Search action. |
| 6 | API support for combined search and filters | The PO confirmed combined filtering behaviour, but the exact API contract for combining search and category parameters still needs verification. |
| 7 | Target application version | The assignment targets Release 2.4, but the available website displays v5.0 in the page title and v2.5 in the footer. The correct test environment still needs confirmation. |

These outstanding points will be reported as assumptions, observations or limitations where appropriate. They will not automatically be classified as defects without an agreed expected behaviour.

## 4. Risks

Likelihood and impact are initial estimates based on the confirmed requirements, API documentation and exploratory testing.

| Priority | Risk | Likelihood | Impact | Why |
|---:|---|---|---|---|
| 1 | Combined search, category and price filters return products that do not satisfy every active condition. | Medium | High | Incorrect results can mislead shoppers and affect purchasing decisions. |
| 2 | Price filtering excludes products at the minimum or maximum boundary, or includes products outside the selected range. | Medium | High | Shoppers may miss affordable products or see products outside their budgets. |
| 3 | Search fails to return valid full or partial matches, or handles letter case and surrounding spaces incorrectly. | Medium | High | Shoppers may believe products are unavailable when they are in the catalogue. |
| 4 | Sorting is incorrect or applies only to the currently visible page instead of all matching results. | Medium | High | Shoppers may not see the correct ordering across the complete result set. |
| 5 | Search, filtering or sorting takes longer than the approximately two-second performance target under normal conditions. | Medium | Medium | Slow responses can frustrate shoppers and lead to abandoned searches. |
| 6 | Pagination does not update correctly after search or filter changes. | Medium | Medium | Shoppers may encounter stale results, empty pages or missing products. |
| 7 | Empty searches, special characters or searches with no matches are handled incorrectly. | Medium | Medium | Shoppers may encounter confusing results, unclear messages or application errors. |
| 8 | Catalogue changes cause search or filtering to return outdated or incomplete results. | Medium | High | Fixed product counts or IDs may become unreliable as catalogue data changes. |
| 9 | API or network failures leave shoppers with misleading results or no useful feedback. | Low | High | Shoppers may believe outdated results are current. |
| 10 | Active filters or sorting options are not clearly communicated. | Medium | Low | Shoppers may misunderstand why particular products are displayed. |
| 11 | The available test environment does not represent the release specified in the assignment. | Medium | High | Results from a different application version may not provide reliable evidence for Release 2.4 approval. |
| 12 | Unconfirmed behaviours, including category selection rules and filter application timing, cause disagreement about expected results. | Medium | Medium | Tests may be judged against behaviour that has not been agreed with the Product Owner. |

The highest priorities are combined-filter accuracy, price boundaries, search accuracy and sorting across all matching results because they directly affect product discovery and purchasing decisions. Performance is also important because the Product Owner specified an approximate two-second target. The application version mismatch remains a release-level risk because it affects the reliability of the overall assessment.

## 5. Scenarios

The scenarios are ordered by risk priority. Expected results are based on the feature brief, API documentation or explicitly stated assumptions. Product Owner answers will replace assumptions where applicable.

The **Automation candidate?** column identifies scenarios selected for possible automation. It does not indicate that the scenario has already been implemented. The **Execution status** column records the current evidence: Automated, Partially automated, Manually tested or Skipped. A status describes the available testing evidence; it does not automatically mean that the full expected behaviour has passed.


| ID | Scenario | Steps | Expected result | Expected result source | Test design type | Test Layer | Automation candidate? | Execution status |
|---|---|---|---|---|---|---|---|---|
| TS-01 | End-to-end search and filter accuracy | Search for a product, select a category and apply a price range. Inspect every returned product. | Every displayed product matches the search term, selected category and inclusive price range. | Product Owner confirmation: combined filters use AND logic; price boundaries are inclusive. | Positive | UI | Yes | Partially automated |
| TS-02 | API search accuracy | Send a search request using a valid product name. Compare returned product names with the search term and catalogue. | Returned products match the search query. The API returns a successful response with product data. | API documentation for `GET /products/search`; Product Owner search rules. | Positive | API | Yes | Partially automated |
| TS-03 | Price range boundaries | Apply a price range. Check products below the minimum, exactly at the minimum, within the range, exactly at the maximum and above the maximum. | Products at either boundary and within the range are included; products outside are excluded. | Product Owner confirmation: price boundaries are inclusive. | Boundary | UI | Yes, if suitable data exists | Skipped |
| TS-04 | API price filtering | Request products using a valid price range, for example `between=price,10,30`. Inspect returned prices. | Returned products fall within the requested range, including products at either boundary. | API documentation for `GET /products` and the `between` parameter; Product Owner confirmation of inclusive boundaries. | Positive, Boundary | API | Yes | Automated |
| TS-05 | Search using a full product name | Enter a full product name into the search field. | Matching product or products are displayed. | Product Owner confirmation: search matches product names. | Positive | UI | Yes | Manually tested |
| TS-06 | Search using a partial product name | Enter part of an existing product name. | Products containing the search term anywhere in their names are returned. | Product Owner confirmation: partial matching anywhere in the product name. | Positive | UI | Yes | Partially automated |
| TS-07 | Case-insensitive search | Search for the same product using lowercase, uppercase and mixed-case versions of the term. | Equivalent results are returned for each version. | Product Owner confirmation: search is case-insensitive. | Positive, Edge | API and UI | Yes | Manually tested |
| TS-08 | Search with no matching products | Search for a term that does not exist in the catalogue. | No unrelated products are displayed. The UI shows a clear no-results message. | Product Owner confirmation: clear no-results message; API response structure documented separately. | Negative | UI and API | Yes | Partially automated |
| TS-09 | Category filtering | Select one category and inspect the displayed products. | All displayed products belong to the selected category. | Feature brief; API documentation for the `by_category` parameter. | Positive | UI and API | Yes | Automated |
| TS-10 | Search and category combination | Search for a product name or partial name, then select a category. Inspect the returned products. | Every displayed product matches the search term and belongs to the selected category. | Product Owner confirmation: search and category filters combine using AND logic. | Positive | UI and API | Yes | Partially automated |
| TS-11 | Sorting by product name | Sort the catalogue by name in ascending and descending directions. Inspect results across pages where possible. | All matching products are ordered alphabetically in the requested direction. | Feature brief; API documentation for the `sort` parameter; Product Owner confirmation that sorting applies to all matching results. | Positive | UI and API | Yes | Partially automated |
| TS-12 | Sorting by price | Sort products by price from lowest to highest and highest to lowest. Inspect results across pages where possible. | All matching products are ordered numerically in the requested direction. | Feature brief; API documentation for the `sort` parameter; Product Owner confirmation that sorting applies to all matching results. | Positive | UI and API | Yes | Partially automated |
| TS-13 | Sorting with active filters | Apply a search or filter, then change the sorting order. | All products matching the active criteria remain included and are sorted across the complete matching result set. | Product Owner confirmation: filters combine and sorting applies to all matching results. | Positive, Integration | UI and API | Yes | Skipped |
| TS-14 | Multiple category selection | Attempt to select more than one category, if the interface supports it. | Record the observed behaviour. Do not classify it as a defect until the expected selection rule is confirmed. | Product Owner clarification outstanding. | Edge, Exploratory | UI | No, initially manual | Skipped |
| TS-15 | Invalid price range | Request a minimum price higher than the maximum. Also test negative and nonnumeric values where the interface or API permits them. | Record the observed response. Do not classify the behaviour as a defect without an agreed validation rule. No application crash should occur. | Invalid-range validation rule remains unconfirmed. | Negative, Boundary | UI and API | Yes, exploratory | Partially automated |
| TS-16 | Empty search input | Submit an empty search or clear an existing search. | The full product catalogue is displayed without an application error. | Product Owner confirmation: empty search displays the full catalogue. | Positive, Edge | UI | Yes | Manually tested |
| TS-17 | Pagination after search or filter changes | Navigate to a later results page, then change the search term or apply a filter. | Updated results are displayed from the first page without stale results. | API documentation for the `page` parameter; verify reset behaviour through testing. | Edge, State transition | UI | Yes | Skipped |
| TS-18 | Pagination completeness | Navigate through multiple result pages and compare product records across pages. | Products are accessible across pages without unintended duplication or omission. | API pagination documentation; completeness is a testing expectation. | Positive, Edge | UI and API | Yes | Partially automated |
| TS-19 | Catalogue changes | Repeat a search or filter after catalogue data has changed, if updated data is available. | Results reflect current catalogue data. Tests do not depend on fixed product counts or IDs. | Test-data reliability requirement; current catalogue behaviour to be observed. | Positive, Regression | UI and API | No, initially manual | Skipped |
| TS-20 | Performance of search and filtering | Measure search and filtering response times under normal conditions. | Search and filtering operations complete in approximately two seconds under normal conditions. | Product Owner confirmation: approximately two-second target. | Performance | UI and API | Yes, if reliable timing measurement is available | Skipped |
| TS-21 | API or network failure | Simulate a failed request or interrupt network access while performing a search or filter. | Record whether the application provides useful error feedback and avoids presenting failed or stale results as current. | Exploratory reliability check; detailed error behaviour remains unspecified. | Negative, Resilience | UI | No, initially manual | Skipped |
| TS-22 | API search with invalid or missing query | Send a search request without the required `q` parameter or with an invalid value. | Record the actual API response and compare it with the documented requirement for `q`. Do not assume a specific status code unless documented. | API documentation identifies `q` as required; exact validation response remains unspecified. | Negative, Input validation | API | Yes, exploratory | Partially automated |
| TS-23 | Active filter and sort visibility | Apply filters and sorting, then inspect the interface. | Record whether shoppers can identify, change and clear active filters and sorting options. | Exploratory usability check; detailed visibility requirements remain unspecified. | Exploratory, Usability | UI | No, initially manual | Skipped |

### Automation priorities and implementation status

Automation priorities are based on customer impact, repeatability and the availability of reliable test data. The following distinguishes implemented checks from additional coverage still required.

#### Implemented automated checks

The current Playwright suite discovers **20 tests across 17 files**. The latest recorded full-suite results include a one-worker run with **20 passed**. A separate four-worker run recorded one intermittent UI price-sort failure; the isolated test and subsequent full-suite run passed. The cause of that intermittent failure remains unconfirmed.

The implemented checks are:

| Area | Implemented coverage | Current assessment |
|---|---|---|
| API search | Search for a product and verify matching results. | Implemented; case handling, whitespace and broader search rules need dedicated tests. |
| API price filtering | Verify returned products fall within a requested price range. | Implemented. |
| API price filtering and boundaries (TS-04) | Check exact minimum `$12.01` and maximum `$14.15`, ensure both boundary prices are returned, and check all returned prices are within the inclusive range. | Implemented; test passed in the recorded full-suite run. |
| API category filtering | Discover a category dynamically and verify returned products belong to it. | Implemented. |
| API combined filtering | Combine category and price parameters and verify both conditions. | Implemented; this does not cover search combined with category and price in the API suite. |
| API sorting | Verify ascending and descending name and price order on returned results. | Implemented; global ordering across all pages needs additional validation. |
| API no-results search | Verify an unmatched search returns no products. | Implemented; UI no-results messaging remains unverified. |
| API missing search query | Verify the response when the required search query is omitted. | Implemented; exact expected validation behaviour remains unspecified. |
| API pagination | Check pagination metadata and records across the first pages. | Implemented; full pagination completeness needs further validation. |
| API invalid price range | Record the response to a reversed price range. | Implemented as an exploratory check; expected validation behaviour remains unspecified. |
| UI search | Search for a product and verify displayed names match the term. | Implemented; dedicated full-name, case and whitespace coverage remains incomplete. |
| UI category filtering | Verify displayed product IDs belong to the selected category. | Implemented. |
| UI price filtering | Verify displayed products respect the selected maximum price. | Implemented. |
| UI combined filtering (TS-01) | Search for `hammer`, select the Hammer category and apply the inclusive `$10–$20` price range. Verify displayed product names, prices and categories. | Implemented; passed in the recorded full-suite run. This is one data combination, not proof of every combination. |
| UI name sorting | Check ascending and descending product-name order. | Implemented; global ordering across all matching results needs additional validation. |
| UI price sorting | Check ascending and descending numerical price order. | Implemented; one intermittent failure occurred in a four-worker run, while isolated and subsequent full-suite runs passed. Root cause unconfirmed. |
| Home page smoke test | Verify that the Toolshop home page loads successfully. | Implemented. |

#### Additional automation priorities

The following work remains, ordered by risk, customer impact and the importance of validating confirmed Product Owner requirements. TS-04 has been removed from this list because exact inclusive boundaries are now covered by the dedicated API test.

| Order | Scenario | Automation priority and purpose |
|---:|---|---|
| 1 | TS-10: Hand Saw and `saw` regression | Extend combined-filter coverage to reproduce the previously observed Hand Saw/`saw` behaviour and verify that every returned product satisfies both criteria against the confirmed target environment. |
| 2 | TS-06 and TS-07: Partial and case-insensitive search | Add dedicated cases for partial matches anywhere in product names and equivalent results across different letter cases. |
| 3 | TS-05: Full product-name search | Verify that searching with a complete product name returns the expected product; investigate the previously observed no-results behaviour. |
| 4 | TS-16: Empty search input | Automate the confirmed requirement that clearing or submitting an empty search displays the full catalogue. |
| 5 | TS-08: UI no-results and special-character behaviour | Verify a clear no-results message and confirm that special characters are treated as plain text without breaking the page. |
| 6 | TS-13: Sorting with active filters | Verify that sorting preserves active search, category and price criteria. |
| 7 | TS-11 and TS-12: Global sorting | Verify ascending and descending name and price sorting across all matching results, not only the visible page. |
| 8 | TS-17: Pagination after criteria changes | Verify that changing search or filters from a later page displays the correct results from the first page. |
| 9 | TS-20: Search and filtering performance | Measure operations against the Product Owner's approximate two-second target under normal conditions. |
| 10 | TS-21: Error handling | Explore network interruptions and API failures, checking that the application provides useful feedback and does not display misleading stale results. |
| 11 | TS-22: Search query validation | Confirm the expected API behaviour for missing and invalid query values with the API owner, then assert the agreed contract. |

The order prioritises remaining core product discovery and filtering accuracy, followed by empty-search and no-results behaviour, combined sorting, pagination, performance and reliability. Multiple-category behaviour, catalogue changes and active-filter visibility remain manual exploratory checks unless their expected behaviour and test conditions are clarified.

Automation should not be treated as complete merely because a related test exists. The execution report will continue to distinguish full, partial and missing scenario coverage.

## 6. Test data and environment

### Test environment

| Component | Environment |
|---|---|
| Application under test | Live Toolshop website. |
| API under test | Toolshop API. |
| API documentation | `https://api.practicesoftwaretesting.com/api/documentation` |
| Browser | Desktop browser, Google Chrome. |
| UI inspection | Browser Developer Tools, especially the Network tab. |
| API inspection | Swagger documentation and API requests. |
| Automation | TypeScript-based UI and API tests using Playwright in the Capstone repository. |
| Operating environment | Windows development machine. |

**Environment limitation:** The live website currently displays v5.0 in the browser page title and v2.5 in the footer, while the assignment brief specifies Release 2.4. No separate Release 2.4 environment has been provided. The Product Owner must confirm the correct target environment before the test results can support final release approval.

### Test data required

| Data | Purpose |
|---|---|
| Existing product names | Test full-name and partial-name searches. |
| Product names with different letter cases | Test case sensitivity. |
| A search term with no matching products | Test empty search results. |
| Existing category names and IDs | Test category filtering. |
| Products with different prices | Test price range filtering and sorting. |
| Products at or near price boundaries | Test minimum and maximum price behaviour. |
| Products with different names and prices | Test ascending and descending sorting. |
| Enough products to span multiple pages | Test pagination and sorting across page boundaries. |
| Invalid price values | Test validation and error handling. |
| Invalid or missing search queries | Test API input handling. |

### Test data management

- Use current catalogue data rather than fixed product IDs or hard-coded product counts.
- Identify suitable products and categories from the live catalogue and API responses when tests are run.
- Record the product names, prices and category information used in each test execution.
- Avoid assuming that a product will remain available throughout the testing period.
- Where exact boundary-price products are unavailable, record the limitation and use available API data to assess the boundary behaviour.
- Do not modify production catalogue data to create test conditions.
- Where the UI and API return different results, record the difference and investigate it rather than assuming either result is correct.

## 7. Release criteria

The release recommendation will be based on test results, defect severity, risk coverage and the clarity of unresolved requirements.

### Ship

Recommend **Ship** when:

- All critical search, category filtering, price filtering and sorting scenarios pass.
- Search and filter results are accurate.
- Combined filters return only products satisfying all active criteria.
- Price filtering respects the confirmed minimum and maximum boundaries.
- Sorting and pagination behave correctly.
- No unresolved critical or high-impact defects remain in the tested functionality.
- API responses support the expected UI behaviour.
- No major usability or error-handling problems prevent shoppers from using the features.
- The Product Owner confirms that the tested environment represents the intended release.

### Hold

Recommend **Hold** when:

- Search or filters return incorrect products.
- Price filtering includes products outside the confirmed range.
- Combined filters ignore criteria or produce misleading results.
- Sorting or pagination causes significant incorrect or missing results.
- Critical functionality is broken or inaccessible.
- A critical or high-impact defect remains unresolved.
- API failures result in misleading product information.
- The tested environment cannot be confirmed as representative of the intended release.

A hold recommendation means the identified problems should be investigated and fixed before release approval.

### Ship with known risks

Recommend **Ship with known risks** when:

- Core search, filtering and sorting functionality works correctly.
- No unresolved critical defects remain.
- Remaining defects have limited impact and are documented.
- The Product Owner understands and accepts the outstanding risks.
- Workarounds are available where necessary.
- The known limitations do not prevent shoppers from finding and comparing products reliably.
- Any remaining environment or requirement uncertainty has been clearly communicated and accepted by the Product Owner.

### Final release recommendation

The final recommendation will be made after executing the planned scenarios, recording the results, reviewing defects and confirming outstanding assumptions with the Product Owner.

The release recommendation will include:

- Total scenarios executed.
- Passed, failed and blocked scenarios.
- Defects found and their severity.
- Outstanding risks and limitations.
- Any assumptions that remain unconfirmed.
- The final recommendation: Ship, Hold or Ship with known risks.