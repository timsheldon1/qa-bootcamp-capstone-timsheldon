# Toolshop Release 2.4 QA Capstone

A QA automation project for testing the Toolshop application and REST API using TypeScript and Playwright.

The project covers product search, category filtering, price filtering, sorting, pagination, and combined API filters. It includes automated API tests, UI tests, manual exploratory testing, and supporting QA documentation.

## Project Scope

The target release for this capstone is Toolshop Release 2.4.

The main testing areas are:

- Product search
- Category filtering
- Price range filtering
- Sorting products by name and price
- API pagination
- Combined category and price filtering
- Search behaviour when no products match
- Invalid and missing API query parameters
- Basic application availability

The test plan identifies 23 test scenarios. The current automated suite provides coverage for several of these scenarios, while others remain partially covered or outstanding.

## QA Documentation

The project includes the following QA documents:

| Document | Description |
|---|---|
| [Test Plan](docs/test-plan.md) | Defines the scope, assumptions, risks, test scenarios, environment and release criteria. |
| [Test Execution Report](docs/test-execution-report.md) | Records automated execution results, scenario-level coverage, observations and the release recommendation. |
| [Defect and Observation Log](docs/defect-and-observation-log.md) | Documents observed behaviour, environment risks and findings requiring clarification. |
| [AI Usage Log](docs/ai-log.md) | Records how AI tools were used, reviewed and verified during the project. |

## Technology Stack

- Node.js
- TypeScript
- Playwright
- Toolshop REST API
- Git and GitHub

## Prerequisites

Install the following:

- [Node.js](https://nodejs.org/)
- [Git](https://git-scm.com/)
- [Visual Studio Code](https://code.visualstudio.com/)

## Setup

### 1. Clone the repository

```bash
git clone https://github.com/timsheldon1/qa-bootcamp-capstone-timsheldon.git
cd qa-bootcamp-capstone-timsheldon
```

### 2. Install dependencies

```bash
npm install
```

### 3. Install the Playwright Chromium browser

```bash
npx playwright install chromium
```

### 4. Configure environment variables

Copy `.env.example` to `.env`.

On PowerShell:

```powershell
Copy-Item .env.example .env
```

The environment file should contain:

```env
TOOLSHOP_URL=https://practicesoftwaretesting.com
TOOLSHOP_API_URL=https://api.practicesoftwaretesting.com
```

Change these values only when testing against a different environment.

Do not commit `.env` or expose credentials and secrets.

## Running the Tests

### Run the complete test suite

```bash
npx playwright test
```

### Run API tests

```bash
npx playwright test "tests/api-.*\.spec\.ts"
```

### Run UI tests

```bash
npx playwright test "tests/ui-.*\.spec\.ts"
```

### Run the smoke test

```bash
npx playwright test tests/smoke.spec.ts
```

### Run TypeScript checks

```bash
npx tsc --noEmit
```

### Check API connectivity

```bash
npm run check
```

## Test Coverage

### API tests

The API suite currently covers:

- Product search with matching results
- Search with no matching products
- Search without a query parameter
- Category filtering
- Price range filtering
- Combined category and price filtering
- Sorting by product name, ascending and descending
- Sorting by product price, ascending and descending
- Pagination across consecutive pages
- Reversed price ranges

### UI tests

The UI suite currently covers:

- Product search
- Category filtering
- Price filtering
- Sorting by product name
- Sorting by product price

A separate smoke test checks that the Toolshop home page loads successfully.

### Coverage limitations

The current automated tests do not cover every scenario in the test plan.

Areas requiring additional testing or clarification include:

- Search combined with category and price filters
- Case-insensitive search
- Exact price boundary behaviour
- Multiple category selection
- Sorting while filters are active
- Pagination after search or filter changes
- Catalogue changes
- Network and API failure handling
- Performance requirements
- Visibility of active filters and sorting selections

Refer to the test execution report for the scenario-by-scenario coverage assessment.

## Project Structure

| Path | Purpose |
|---|---|
| `tests/` | Automated API, UI and smoke tests |
| `docs/` | Test plan, execution report, observation log and AI usage log |
| `scripts/` | Helper scripts, including the API connectivity check |
| `.github/` | GitHub configuration and workflows |
| `playwright.config.ts` | Playwright test configuration |
| `tsconfig.json` | TypeScript compiler configuration |
| `.env.example` | Example environment configuration |
| `package.json` | Project dependencies and scripts |

## Current Validation Results

Latest recorded local validation: 9 December 2026.

| Check | Result |
|---|---|
| Complete Playwright test suite | 18 passed, 0 failed, 0 skipped |
| API tests | 12 passed |
| UI tests | 5 passed |
| Smoke test | 1 passed |
| TypeScript compilation (`npx tsc --noEmit`) | Passed |
| API connectivity (`npm run check`) | HTTP 200 |

These results describe the recorded local execution. They may change as tests are updated or the live application changes.

Passing automated tests does not mean every planned scenario has been fully validated.

## Testing Notes and Limitations

- The product catalogue is live and may change between test runs.
- Tests should discover categories and product data dynamically rather than rely on fixed product counts or IDs.
- API filtering checks operate on the data returned by the relevant API response.
- Some API behaviours, such as missing search parameters and reversed price ranges, are recorded as observations pending confirmation of expected requirements.
- Manual exploration identified possible issues with combined search and category filtering and category selection persistence.
- The capstone brief targets Release 2.4, but the live environment displayed inconsistent version information: the browser page title showed v5.0, while the website footer showed v2.5.
- The correct target environment must be confirmed before final release assessment.
- Test results should be interpreted against the agreed requirements and assumptions in the test plan.

## Release Recommendation

**Current recommendation: HOLD pending clarification and further validation.**

The automated suite passes all 18 recorded tests. However, the target environment and several expected behaviours remain unresolved, and some planned scenarios are not yet covered.

The release recommendation should be reassessed after the Product Owner confirms the target environment and outstanding requirements, and the relevant tests have been completed.

## Security

- Never commit `.env`.
- Do not include passwords, API keys, tokens or other sensitive information in test reports.
- Use environment variables for configuration that should not be stored in source control.