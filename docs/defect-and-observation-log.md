# Toolshop Release 2.4 Defect and Observation Log

## 1. Purpose

This document records issues and unusual behaviour identified during manual exploration and API testing of the Toolshop application.

Findings are classified as confirmed defects, observations, API contract observations or environment risks. Behaviour is not classified as a confirmed defect unless the expected result is supported by an agreed requirement or API contract.

## 2. Summary

| ID | Finding | Classification | Status |
|---|---|---|---|
| OBS-01 | Application version mismatch | Environment risk | Awaiting clarification |
| OBS-02 | Search and category combination | Potential defect | Awaiting target environment validation |
| OBS-03 | Category filter state after clearing search | Observation | Awaiting clarification |
| OBS-04 | Search without a query parameter | API contract observation | Awaiting clarification |
| OBS-05 | Reversed price range | API validation observation | Awaiting clarification |
| OBS-06 | Partial product-name search does not match internal substrings | Potential defect | Awaiting target environment validation |
| OBS-07 | Full product-name search returns no results | Potential defect | Awaiting target environment validation |
| OBS-08 | Empty search returns no products instead of the full catalogue | Potential defect | Awaiting target environment validation |
| OBS-09 | Special-character search returns a clear no-results message without an API error | Observation | Verified |
**Confirmed defects:** None established from the currently available evidence.

## 3. Detailed Findings

### OBS-01: Application version mismatch

**Classification:** Environment risk  
**Status:** Awaiting Product Owner clarification  
**Priority:** Release-gate clarification

**Description:**

The capstone brief identifies Release 2.4 as the target. During manual exploration, the live website displayed inconsistent version information.

**Steps to reproduce:**

1. Open https://practicesoftwaretesting.com.
2. Inspect the browser page title.
3. Scroll to the website footer.
4. Compare the displayed version information.

**Actual result:**

- Browser page title displayed v5.0.
- Website footer displayed v2.5.

**Expected result:**

The test environment should correspond to the agreed target release, Release 2.4.

**Impact:**

Testing against an incorrect release could produce results that do not accurately represent the target release. This limits confidence in the test results and prevents an unconditional release recommendation.

**Evidence:**

Manual browser inspection of the page title and footer.

**Action required:**

Ask the Product Owner to confirm the correct test environment and target version before final release assessment.

---

### OBS-02: Search and category filters may not combine correctly

**Classification:** Potential defect
**Status:** Awaiting validation against the confirmed target environment
**Priority:** Medium

**Description:**

The Product Owner confirmed that search, category and price filters must work together. Products displayed should satisfy all active filtering criteria.

During manual exploration, the Hand Saw category was selected and the search term `saw` was entered. The resulting products included Circular Saw as well as Wood Saw.

A separate API exploration using the search endpoint with a category parameter also returned search results that were not restricted to the selected category.

**Steps to reproduce:**

1. Open the Toolshop home page.
2. Select the Hand Saw category.
3. Enter `saw` in the search field.
4. Click Search.
5. Inspect the displayed products.

**Actual result:**

Circular Saw appeared alongside Wood Saw, despite the Hand Saw category being selected.

The API exploration also indicated that the category parameter did not restrict the search results.

**Expected result:**

Displayed products should satisfy the search term and selected category. When a price range is also active, products should satisfy all three criteria.

**Impact:**

Users may receive products outside their selected category or price range, making it harder to narrow down search results.

**Evidence:**
- Manual UI exploration using the Hand Saw category and search term saw.
- API endpoint exploration indicating that the category parameter did not restrict search results.
- Automated UI test tests/ui-combined-filters.spec.ts (TS-01), which passed in the full Playwright suite. The test verifies combined search, Hammer category and inclusive $10–$20 price filtering.
**Evidence limitation:** TS-01 validates the Hammer category combination. It does not reproduce or resolve the separate Hand Saw/saw observation. The original finding remains open pending validation against the confirmed target environment.

**Action required:**

Confirm the correct Release 2.4 test environment, reproduce the behaviour there, and automate the combined search, category and price scenarios. If the behaviour is reproduced, record it as a confirmed defect with supporting evidence.

### OBS-03: Category selection resets when search is cleared

**Classification:** Observation  
**Status:** Awaiting Product Owner clarification  
**Priority:** Medium

**Description:**

During manual exploration, clearing the search field and clicking Search also reset the selected Hand Saw category checkbox.

**Steps to reproduce:**

1. Open the Toolshop home page.
2. Select the Hand Saw category.
3. Enter a search term and submit it.
4. Clear the search field.
5. Click Search.
6. Inspect the Hand Saw checkbox.

**Actual result:**

The category checkbox became unchecked.

**Expected result:**

The expected behaviour is not yet confirmed. The category selection may be expected to persist, or clearing search may intentionally reset all filters.

**Impact:**

Users may lose previously selected filters when clearing a search, potentially requiring them to select their filters again.

**Evidence:**

Manual UI exploration.

**Action required:**

Confirm the expected filter persistence and reset behaviour with the Product Owner.

---

### OBS-04: Search endpoint accepts a missing query parameter

**Classification:** API contract observation  
**Status:** Awaiting API owner clarification  
**Priority:** Medium

**Description:**

The API documentation identifies the search query parameter `q` as required. However, calling the search endpoint without this parameter returned HTTP 200 with an empty result.

**Steps to reproduce:**

1. Send a GET request to:

   `https://api.practicesoftwaretesting.com/products/search`

2. Inspect the HTTP response status and response body.

**Actual result:**

- HTTP status: 200
- Total results: 0
- Data: Empty array

**Expected result:**

The documented API contract identifies `q` as required. However, the exact response expected when the parameter is missing has not been established from the available documentation.

**Impact:**

Clients may receive a successful response for an incomplete request. This could make it harder for clients to distinguish an invalid request from a valid search that returns no products.

**Evidence:**

Automated test: `tests/api-search-missing-query.spec.ts`.

**Action required:**

Confirm whether the API should return a client validation error, such as HTTP 400, when `q` is missing, or whether the current response is intentional.

---

### OBS-05: Reversed price range returns an empty result

**Classification:** API validation observation  
**Status:** Awaiting API owner clarification  
**Priority:** Low

**Description:**

The API accepted a reversed price range in which the minimum price was greater than the maximum price.

**Steps to reproduce:**

1. Send a GET request to:

   `https://api.practicesoftwaretesting.com/products?between=price,30,10`

2. Inspect the HTTP response.

**Actual result:**

- HTTP status: 200
- Total results: 0
- Data: Empty array

**Expected result:**

The expected handling of reversed price ranges has not been specified in the available requirements.

**Impact:**

Invalid filter input may be accepted without an explicit validation response. This could make input validation behaviour less predictable for API consumers.

**Evidence:**

Automated test: `tests/api-invalid-price-range.spec.ts`.

**Action required:**

Confirm whether the API should return an empty result or reject the invalid range with a validation error.

---

### OBS-06: Partial product-name search does not match internal substrings

**Classification:** Potential defect
**Status:** Awaiting validation against the confirmed target environment
**Priority:** Medium

**Description:**

The Product Owner confirmed that partial search terms should match anywhere within a product name.

API exploration showed that searches using substrings from the middle of existing product names returned no results.

**Steps to reproduce:**

1. Send a GET request to `/products/search?q=ham`.
2. Repeat using `ammer`.
3. Repeat using `mmer`.
4. Compare the returned products and result counts.

**Actual result:**

- `ham`: 7 results.
- `ammer`: 0 results.
- `mmer`: 0 results.
- `Hammer`: 6 results.
- `hammer`: 6 results.

**Expected result:**

Partial search terms should match anywhere in product names. Searches for `ammer` and `mmer` should therefore return products containing those substrings.

**Impact:**

Users may fail to find products when searching with incomplete words or substrings from the middle of product names.

**Evidence:**

Manual API exploration against the configured Toolshop API endpoint.

**Evidence limitation:** The live application version differs from the specified Release 2.4 target. This finding requires reproduction against the confirmed target environment before final defect classification.

**Action required:**

Confirm the target environment, reproduce the searches and add automated coverage for partial product-name matching.
---

## 4. Confirmed Defect Summary

No confirmed defects are recorded at this stage.

This does not mean that the application is free from defects. It means the current findings require additional requirement clarification or evidence before they can be classified as confirmed defects.

The observations should not be closed merely because the current automated tests pass. Their status should be updated after the expected behaviour has been agreed and the relevant scenarios have been retested.

## 5. Follow-up Actions

| Action | Reason | Status |
|---|---|---|
| Confirm Release 2.4 test environment | Resolve version mismatch | Pending |
| Reproduce combined search, category and price filtering | Validate the confirmed filtering requirement against the target environment | Pending |
| Confirm filter persistence behaviour | Establish expected UI state when search is cleared | Pending |
| Confirm missing search parameter handling | Clarify API contract | Pending |
| Confirm reversed price range handling | Establish input validation rules | Pending |
| Add or update tests after clarification | Align automation with agreed requirements | Pending |
| Rerun affected tests and update findings | Verify behaviour against confirmed expectations | Pending |
| Validate partial product-name matching | Confirm substring matching against the agreed requirement | Pending |

## 6. Conclusion

The findings in this document identify areas requiring Product Owner or API owner clarification.

They should remain observations until the expected behaviour is established. Once clarified, the relevant test-plan scenarios should be updated, tests should be added or revised, and the application should be retested.

Any finding that fails an agreed requirement should then be assessed and classified as a confirmed defect where appropriate.

The application should not receive unconditional release approval until the target environment and outstanding expected behaviours have been confirmed and the relevant validation has been completed.