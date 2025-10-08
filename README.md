# Demo Playwright TypeScript Framework

This project is a **Playwright automation framework** built with TypeScript, demonstrating UI testing for a sample website. It includes page object models (POM), automated UI tests, Docker support, and reporting via Allure.

---

## Features

- **UI Tests** using Playwright with TypeScript  
- **Page Object Model (POM)** structure for maintainable tests  
- **Cross-browser testing**: Chromium, Firefox, WebKit  
- **Docker support** for containerized test execution  
- **Allure Reports** for visualizing test results  
- **Environment configuration** via `.env` and GitHub Actions secrets  

---

## Installation

1. **Clone the repository**
```bash
git clone <repo-url>
cd demo-pw-ts-framework
```
2. **Install dependencies**
```bash
npm ci
```
3. **Install Playwright browsers**
```bash
npx playwright install --with-deps
```
4. **Create .env file at project root**
```env
BASE_URL=https://example.com/
```

## Running Tests

**Run locally**
```bash
npx playwright test
```
**Run a specific test file**
```bash
npx playwright test tests/ui/landingPage.spec.ts
```
**Generate HTML report**
```bash
npx playwright show-report
```
**Generate Allure report**
```bash
npx allure generate allure-results --clean -o allure-report
npx allure open allure-report
```

## Using Docker

1. **Build and run tests**
```bash
docker-compose up --build
```
2. **Stop container**
```bash
docker-compose down
```
This allows tests to run in a consistent environment across machines without installing Node or browsers locally.

## Project Structure

```bash
.
├─ page_objects/        # Page Object Models
│  ├─ HomePage.ts
│  ├─ AboutPage.ts
│  └─ ServicesPage.ts
├─ tests/               # Test files
│  └─ ui/
│     └─ landingPage.spec.ts
├─ playwright.config.ts # Playwright configuration
├─ Dockerfile
├─ docker-compose.yml
└─ package.json
```

---
How It Works

1. Page Object Model (POM) separates selectors and actions for maintainability.
2. Tests import POM classes and perform actions/assertions.
3. Before each test, cookies are accepted and pages are prepared.
4. Cross-browser tests are configured via playwright.config.ts.
5. Reports are generated automatically after test runs and can be viewed via HTML or Allure.

---
CI Integration

GitHub Actions workflow is configured to:
- Install dependencies
- Run tests on pull requests
- Generate and store test reports as artifacts
