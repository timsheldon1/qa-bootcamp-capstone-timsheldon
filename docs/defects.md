# Defect Report

## Defect Assessment

No confirmed defects were established during the current testing cycle.

The automated Playwright suite contains 20 tests covering API and UI behaviour, including search, category filtering, combined filters, price filtering, sorting, pagination, price boundaries and basic page availability. The complete suite passed when executed from a fresh clone of the merged `main` branch using two workers (20 passed). The isolated UI price-sort test also passed.

However, this result does not establish that the application is free from defects. The existing `docs/defect-and-observation-log.md` records unresolved findings involving the application version mismatch, combined search and category filtering, partial product-name matching, full product-name search, empty search behaviour, category state persistence and API input validation. These findings have not been classified as confirmed defects because some expected behaviours require clarification and the tested live application's displayed version does not match the Release 2.4 target identified in the capstone brief.

Confidence in the tested behaviour is therefore moderate within the scenarios covered, but limited for the intended Release 2.4 release. The automated tests provide repeatable evidence for the 20 covered scenarios, but they do not cover every possible input, product, user journey or environment. Testing was limited to the configured API and Chromium browser environment. Other browsers, mobile layouts, accessibility, security, performance, and the confirmed Release 2.4 environment were not comprehensively validated.

One full-suite run using four workers produced an intermittent UI price-sort failure, while the isolated test and a subsequent full-suite run using two workers passed. This has not been established as an application defect. It remains a test reliability observation that should be monitored in future runs.

No defect reports are being raised at this stage. The unresolved findings should remain documented in `docs/defect-and-observation-log.md` until the target environment and expected behaviours are confirmed. Any finding that subsequently fails an agreed requirement should be reproduced, supported with evidence and reported using the defect-report template.
