# Sauce Demo Practice

End-to-end test automation suite for [Sauce Labs Demo](https://www.saucedemo.com) — a sample e-commerce web application. Built with **Playwright** and **TypeScript** using the Page Object Model pattern.

## What's Tested

| Suite | Tests | Coverage |
|-------|-------|----------|
| Login | 5 | Valid/invalid credentials, locked user, empty fields |
| Inventory | 8 | Product display, add/remove items, sorting, logout |
| Cart | 4 | View items, remove items, continue shopping, checkout |
| Checkout | 7 | Form validation, order total, order completion |

**24 tests total** covering the full shopping workflow.

## Project Structure

```
src/
├── pages/          # Page Object Models
│   ├── login.page.ts
│   ├── inventory.page.ts
│   ├── cart.page.ts
│   └── checkout.page.ts
├── tests/          # Test specifications
│   ├── login.spec.ts
│   ├── inventory.spec.ts
│   ├── cart.spec.ts
│   └── checkout.spec.ts
├── fixtures/       # Custom Playwright fixtures
│   └── test-fixtures.ts
└── reporters/      # Custom test reporter
    └── test-logger.ts
```

## Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher recommended)

## Setup

```bash
# Install dependencies
npm install

# Install Playwright browsers
npx playwright install
```

## Running Tests

```bash
# Run all tests (headless)
npm test

# Run with browser visible
npm run test:headed

# Run in Playwright UI mode
npm run test:ui

# Run a specific suite
npm run test:login
npm run test:inventory
npm run test:cart
npm run test:checkout

# Run with custom logging reporter
npm run test:log

# View HTML test report
npm run report
```

## Tech Stack

- **[Playwright](https://playwright.dev/)** — Browser automation & testing framework
- **[TypeScript](https://www.typescriptlang.org/)** — Type-safe test code with strict mode
- **Page Object Model** — Encapsulates page interactions for maintainability
- **Custom Fixtures** — Provides pre-authenticated and unauthenticated test states
- **Custom Reporter** — Timestamped console output with step-level logging

## Configuration

- **Browser:** Chromium (Desktop Chrome)
- **Base URL:** `https://www.saucedemo.com`
- **Retries:** 2 in CI, 0 locally
- **Screenshots:** Captured on failure
- **Traces:** Enabled on first retry

Path aliases are configured in `tsconfig.json`:
- `@pages/*` → `./src/pages/*`
- `@tests/*` → `./src/tests/*`
- `@fixtures/*` → `./src/fixtures/*`
