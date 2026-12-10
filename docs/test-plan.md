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

## 3. Assumptions

These assumptions will guide testing until the Product Owner provides clarification. They are not confirmed requirements.

| No. | Unclear point | Assumption to test against |
|---:|---|---|
| 1 | Does search support partial product names? | A partial name should return products whose names contain the search term. |
| 2 | Is search case-sensitive? | Search should return equivalent results regardless of letter case. |
| 3 | How should spaces and empty search input be handled? | Leading and trailing spaces should not cause incorrect results. An empty search should not produce an application error. |
| 4 | What happens when no products match? | A clear no-results message should be displayed. |
| 5 | Can shoppers select multiple categories? | Until confirmed, testing will focus on selecting one category at a time. |
| 6 | How should combined filters work? | Search, category and price conditions should work together using AND logic. A product must satisfy every active condition. |
| 7 | Are price boundaries inclusive? | Products priced exactly at the minimum or maximum should be included. |
| 8 | How should invalid price ranges be handled? | A minimum price greater than the maximum should be rejected or produce clear validation feedback. Negative and nonnumeric values should not cause an application error. |
| 9 | What happens to filters when the search term changes? | Existing filters should remain active unless the shopper removes them or the Product Owner specifies otherwise. |
| 10 | Which sorting directions are supported? | Both ascending and descending sorting should be available for product name and price. |
| 11 | How are products with identical names or prices ordered? | Either order is acceptable until a specific tie-breaking rule is confirmed. |
| 12 | How should sorting work with active filters? | Sorting should apply to filtered results, not the entire catalogue. |
| 13 | What response time is acceptable? | Search, filtering and sorting should respond within an agreed performance target. Until then, response times will be recorded without treating an arbitrary threshold as a requirement. |
| 14 | What happens to pagination after a search or filter change? | Results should return to the first page after criteria change. |
| 15 | How should large result sets behave? | Results should remain accessible through pagination without missing or duplicating products. |
| 16 | Can search and filters be combined through the API? | The API should support the combined behaviour expected from the shopper-facing interface. This requires clarification because search and product-list operations are documented separately. |
| 17 | How should the UI reflect catalogue changes? | Search and filter results should reflect the latest available catalogue data returned by the API. |
| 18 | How should API or network failures be communicated? | The shopper should receive clear feedback and be able to retry rather than being shown misleading results. |
| 19 | Which application version is the actual test target? | The assignment targets Release 2.4, but the available website displays v5.0 in the page title and v2.5 in the footer. The Product Owner must confirm the correct environment before release approval. |

These assumptions will be reviewed and updated after the Product Owner's answers. If an assumption cannot be confirmed, the relevant result will be reported as an observation or limitation rather than automatically classified as a defect.

## 4. Risks

Likelihood and impact are initial estimates based on the feature requirements and exploratory testing.

| Priority | Risk | Likelihood | Impact | Why |
|---:|---|---|---|---|
| 1 | Search, filters or sorting return products that do not match the selected criteria. | Medium | High | Shoppers may make purchasing decisions based on incorrect results. |
| 2 | Price filtering includes products outside the selected range. | Medium | High | Shoppers may see products outside their budgets or miss affordable products. |
| 3 | Search fails to find products that should match. | Medium | High | Shoppers may believe products are unavailable, potentially resulting in lost sales. |
| 4 | Combining search, category and price filters produces incorrect results or ignores a criterion. | Medium | High | Shoppers may receive misleading results when narrowing down products. |
| 5 | Sorting displays products in the wrong order. | Medium | Medium | Shoppers may struggle to compare products by name or price. |
| 6 | Catalogue changes cause search or filtering to return outdated or incomplete results. | Medium | High | Product data changes during testing and fixed IDs or counts may become unreliable. |
| 7 | Pagination does not update correctly after search or filter changes. | Medium | Medium | Shoppers may miss matching products or encounter empty pages. |
| 8 | Search or filtering takes too long to return results. | Medium | Medium | Slow responses can frustrate shoppers and cause abandonment. |
| 9 | Empty searches, invalid price ranges or searches with no matches are not handled properly. | Medium | Medium | Shoppers may encounter confusing messages or application errors. |
| 10 | API or network failures leave shoppers with misleading results or no useful feedback. | Low | High | Shoppers may believe outdated results are current. |
| 11 | Active filters or sorting options are not clearly communicated. | Medium | Low | Shoppers may misunderstand why particular products are displayed. |
| 12 | The available test environment does not represent the release specified in the assignment. | Medium | High | Results from a different application version may not provide reliable evidence for Release 2.4 approval. |

The highest priorities are result accuracy, price boundaries, search matching and combined filtering because they directly affect product discovery and customer purchasing decisions. The version mismatch is also a release-level risk because it affects the reliability of the overall assessment.

## 5. Scenarios

The scenarios are ordered by risk priority. Expected results are based on the feature brief, API documentation or explicitly stated assumptions. Product Owner answers will replace assumptions where applicable.

The **Automation candidate?** column identifies scenarios selected for possible automation. It does not indicate that the scenario has already been implemented. Actual implementation and execution status will be recorded in the test execution report.

| ID | Scenario | Steps | Expected result | Expected result source | Type | Automation candidate? |
|---|---|---|---|---|---|---|
| TS-01 | End-to-end search and filter accuracy | Search for a product, select a category and apply a price range. Inspect every returned product. | Every displayed product matches the search term, selected category and price range. | Assumption: combined filters use AND logic. | UI | Yes |
| TS-02 | API search accuracy | Send a search request using a valid product name. Compare returned product names with the search term and catalogue. | Returned products match the search query. The API returns a successful response with product data. | API documentation for `GET /products/search`; matching behaviour assumption. | API | Yes |
| TS-03 | Price range boundaries | Apply a price range. Check products below the minimum, exactly at the minimum, within the range, exactly at the maximum and above the maximum. | Products at or within the selected boundaries are included; products outside are excluded. | Feature brief for price filtering; inclusive boundaries assumption. | UI | Yes, if suitable data exists |
| TS-04 | API price filtering | Request products using a valid price range, for example `between=price,10,30`. Inspect returned prices. | Returned products fall within the requested price range. | API documentation for `GET /products` and the `between` parameter. Boundary inclusivity remains an assumption. | API | Yes |
| TS-05 | Search using a full product name | Enter a full product name into the search field. | Matching product or products are displayed. | Feature brief and API documentation describing search on the product name. | UI | Yes |
| TS-06 | Search using a partial product name | Enter part of an existing product name. | Products containing the search term in their names are returned. | Assumption pending Product Owner confirmation. | UI | Yes |
| TS-07 | Case-insensitive search | Search for the same product using lowercase, uppercase and mixed-case versions of the term. | Equivalent results are returned for each version. | Assumption pending Product Owner confirmation. | API and UI | Yes |
| TS-08 | Search with no matching products | Search for a term that does not exist in the catalogue. | No unrelated products are displayed. A clear no-results response or message is provided. | Assumption pending Product Owner confirmation; API documentation describes response structure but does not confirm zero-match status. | UI and API | Yes |
| TS-09 | Category filtering | Select one category and inspect the displayed products. | All displayed products belong to the selected category. | Feature brief; API documentation for the `by_category` parameter. | UI and API | Yes |
| TS-10 | Search and category combination | Search for a product name or partial name, then select a category. Inspect the returned products. | Every displayed product matches the search term and belongs to the selected category. | Assumption pending Product Owner confirmation. | UI and API | Yes |
| TS-11 | Sorting by product name | Sort the catalogue by name in ascending and descending directions. | Product names appear in the correct alphabetical order for each direction. | Feature brief and API documentation for the `sort` parameter. | UI and API | Yes |
| TS-12 | Sorting by price | Sort products by price from lowest to highest and highest to lowest. | Products appear in the correct numerical price order. | Feature brief and API documentation for the `sort` parameter. | UI and API | Yes |
| TS-13 | Sorting with active filters | Apply a search or filter, then change the sorting order. | The filtered products remain selected and are displayed in the requested order. | Assumption pending Product Owner confirmation. | UI | Yes |
| TS-14 | Multiple category selection | Attempt to select more than one category, if the interface supports it. | Behaviour matches the Product Owner's confirmed rule. Until confirmed, record the observed behaviour without treating it as a defect. | Product Owner answer pending. | UI | No, pending clarification |
| TS-15 | Invalid price range | Enter or select a minimum price higher than the maximum. Also test negative and nonnumeric values where the interface permits them. | Invalid values are rejected or clear validation feedback is shown. No application error occurs. | Assumption pending Product Owner confirmation. | UI and API | Yes |
| TS-16 | Empty search input | Submit an empty search or clear an existing search. | The application handles the empty input without an error and displays the expected unfiltered or empty state. | Assumption pending Product Owner confirmation. | UI | Yes |
| TS-17 | Pagination after search or filter changes | Navigate to a later results page, then change the search term or apply a filter. | Updated results are displayed from the first page, without stale results. | Assumption pending Product Owner confirmation; API documentation for the `page` parameter. | UI | Yes |
| TS-18 | Pagination completeness | Navigate through multiple result pages and compare product records across pages. | Products are accessible across pages without unintended duplication or omission. | API documentation for pagination fields; completeness expectation is an assumption. | UI and API | Yes |
| TS-19 | Catalogue changes | Repeat a search or filter after catalogue data has changed, if updated data is available. | Results reflect the current catalogue data. Tests do not depend on fixed product counts or IDs. | Assumption pending Product Owner confirmation. | UI and API | No, initially manual |
| TS-20 | Performance of search and filtering | Measure the time taken for search, category filtering, price filtering and sorting under normal conditions. | Operations complete within the performance target agreed with the Product Owner. | Product Owner answer pending. | UI and API | Partially |
| TS-21 | API or network failure | Simulate a failed request or interrupt network access while performing a search or filter. | A clear error is displayed. The application does not present failed or stale results as current. | Assumption pending Product Owner confirmation. | UI | No, initially manual |
| TS-22 | API search with invalid or missing query | Send a search request without the required `q` parameter or with an invalid value. | The API handles invalid input according to its documented validation and error behaviour without returning misleading product results. | API documentation for the required `q` parameter; exact validation response needs confirmation. | API | Yes, after response behaviour is confirmed |
| TS-23 | Active filter and sort visibility | Apply filters and sorting, then inspect the interface. | The shopper can understand which filters and sorting options are active and can change or clear them. | Assumption pending Product Owner confirmation. | UI | No, initially manual |

### Planned automation priorities

The initial automation priorities are:

- **TS-01:** End-to-end search, category and price filter accuracy through the UI.
- **TS-02:** API search accuracy.
- **TS-03 and TS-04:** Price boundary and API price filtering.
- **TS-09 and TS-10:** Category filtering and combined search/category behaviour.
- **TS-11 and TS-12:** Sorting by name and price.
- **TS-13:** Sorting while filters are active.
- **TS-17 and TS-18:** Pagination after criteria changes and pagination completeness.
- **TS-22:** API handling of invalid or missing search queries, after the expected response is confirmed.

These priorities cover the main customer-facing risks and provide repeatable checks of search, filtering, sorting and pagination.

Manual testing will initially be used for catalogue changes, performance observations, network failure handling and interface clarity where additional setup or Product Owner clarification may be required.

The test execution report will distinguish between fully implemented scenarios, partially covered scenarios and scenarios that have not yet been executed. A passing automated test will not be treated as proof that every step of its related scenario has been covered.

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