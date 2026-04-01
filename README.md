# Playwright TypeScript Test Automation Framework

This project contains a Playwright + TypeScript framework with a ready-to-run login test for:

https://practicetestautomation.com/practice-test-login/

## Tech stack

- Playwright Test
- TypeScript
- Page Object Model (POM)
- Shared Fixtures Layer
- API Layer

## Project structure

- `pages/LoginPage.ts` - Page object for the login page
- `fixtures/test-fixtures.ts` - Shared fixtures (credentials, page objects, API objects)
- `api/BaseApi.ts` - Base API helper for GET/POST form requests
- `api/AuthApi.ts` - Authentication-related API wrapper
- `tests/auth/login.spec.ts` - Positive + negative login UI tests
- `tests/api/auth-api.spec.ts` - API smoke tests
- `playwright.config.ts` - Playwright configuration
- `.github/workflows/playwright.yml` - GitHub Actions CI pipeline

## Run tests

```bash
npm test
```

Run only authentication UI tests:

```bash
npm run test:auth
```

Run only API smoke tests:

```bash
npm run test:api
```

Run in headed mode:

```bash
npm run test:headed
```

Open Playwright UI mode:

```bash
npm run test:ui
```

Open last HTML report:

```bash
npm run report
```

## Credentials

Default credentials are built into the test:

- Username: `student`
- Password: `Password123`

You can override them using environment variables:

```powershell
$env:PTA_USERNAME = "student"
$env:PTA_PASSWORD = "Password123"
npm test
```

## CI (GitHub Actions)

The workflow runs on pushes and pull requests to `main` and `master`:

- Installs dependencies with `npm ci`
- Installs Playwright Chromium
- Runs all tests with `npm test`
- Uploads `playwright-report` and `test-results` as artifacts
