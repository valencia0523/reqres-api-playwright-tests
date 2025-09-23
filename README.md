# ReqRes API Playwright Tests

[![CI](https://github.com/valencia0523/reqres-api-playwright-tests/actions/workflows/ci.yml/badge.svg)](https://github.com/valencia0523/reqres-api-playwright-tests/actions/workflows/ci.yml)

End-to-end API test suite with Playwright + Ajv, fully CI-integrated.

API-only test automation project using Playwright + TypeScript.
This repository demonstrates real-world QA engineering practices focused on API validation, JSON Schema checks, error handling, and GitHub Actions CI integration.

## Features

### API Tests

- **List users** with schema validation
- **Single user** details check
- **User not found (404)** case validation
- **Login success/failure** with schema checks
- **Create & update user** (POST/PUT) with payload + schema validation

### Schema Validation

- **Ajv** used for strict JSON schema validation
- Covers both **success** and **error** responses

### CI-Ready

- GitHub Actions workflow (`.github/workflows/ci.yml`)
- Browser download skipped (API-only, faster CI)

### Reports & Artifacts

- **HTML report** → `reports/playwright-report`
- **Raw artifacts (JSON logs, traces)** → `reports/test-results`

<br>

## Project Structure

```
reqres-api-playwright-tests/
├── tests/           # API test specs (users, login, create/update)
├── utils/           # schema.ts (JSON schemas + validator)
├── reports/         # test-results & playwright-report
├── playwright.config.ts  # Playwright config (API only)
├── package.json
└── .github/workflows/ci.yml  # GitHub Actions workflow
```

<br>

## Setup

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment

Copy `.env.example` to `.env` and set your real values:

```bash
cp .env.example .env
```

Example:

```env
REQRES_API_KEY=your_api_key_here
```

### 3. Run all tests

```bash
npx playwright test
```

### 4. Show last HTML report

```bash
npm run report
```

<br>

## Code Quality

Keep code clean and consistent:

```bash
# Check lint issues
npm run lint

# Auto-format code
npm run format
```

<br>

## Reports & Artifacts

- **HTML report**: `reports/playwright-report`
- **Artifacts**: `reports/test-results`

<br>

## GitHub Actions CI

The project includes a ready-to-use GitHub Actions workflow:
`.github/workflows/ci.yml`

### What it does

- Runs on push, pull requests, and nightly schedule (02:00 UTC)
- Executes all API tests (no browser context)
- Uploads:
  - HTML reports
  - Raw artifacts (test results)

<br>

## Tech Stack

- [Playwright (TypeScript)](https://playwright.dev/docs/test-intro)
- [Ajv](https://ajv.js.org/)
- dotenv for environment configs
- GitHub Actions for CI/CD

<br>

## What this project demonstrates

- Practical **API test automation** skills:
  - Success & error case coverage
  - JSON schema validation with Ajv
  - Data-driven payload validation

- **Maintainable codebase** with schemas separated in `utils`
- **CI/CD readiness**: automated pipeline with reports/artifacts
- **Real-world QA mindset**: schema-based validation, error handling, structured test organisation
