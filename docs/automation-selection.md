# Automation Selection – Toolshop Release 2.4

## Selection approach

Automation candidates were selected based on repeatability, stability, business importance and the value of detecting regressions. Priority was given to core product search, filtering and sorting behaviour that could be verified using the live website and API.

Exploratory scenarios and behaviours with unclear expected results were kept for manual testing until the requirements could be confirmed.

## Selected automation scenarios

| Scenario | Test layer | Reason for selection |
|---|---|---|
| Product search | UI | Verifies that users can search for products and that displayed results match the search term. |
| Category filtering | UI | Checks that selecting a category displays products belonging to that category. |
| Price filtering | UI | Verifies that displayed product prices respect the selected price range. |
| Product search | API | Provides a repeatable check that the search endpoint returns matching products. |
| Category filtering | API | Verifies that the API returns products belonging to the requested category. |
| Price filtering | API | Checks that returned product prices fall within the requested range. |
| Sorting by name and price | API | Verifies ascending and descending ordering directly from API responses. |
| Combined category and price filtering | API | Checks that two filtering parameters work together and return products satisfying both conditions. |

## Scenarios left for manual testing

**Search combined with category filtering:** Kept for further investigation because the observed live behaviour did not consistently restrict search results to the selected category. The expected behaviour needs confirmation from the Product Owner.

**Filter persistence after clearing search:** Kept manual because it is not yet clear whether category selections should remain selected or reset when the search is cleared.

**Exact price boundaries in the UI:** Kept manual because the price slider uses whole-number increments, making exact decimal boundary checks difficult.

**Pagination after changing filters:** Kept for further investigation because the expected pagination reset behaviour needs clarification.

**Performance and error handling:** Kept manual until performance targets and expected error responses are confirmed.

## Selection outcome

The selected scenarios prioritise core, repeatable catalogue behaviour at both UI and API levels. They provide useful regression coverage without relying on assumptions about unclear requirements.

The automated implementation was subsequently expanded to cover additional scenarios. The current Playwright suite contains 18 passing tests, including API and UI coverage.
