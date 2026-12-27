# Playwright UI Automation Portfolio

End-to-end UI test automation portfolio using **Playwright**, **JavaScript** and **GitHub Actions**.

## Project Overview

This project demonstrates UI test automation of the [SauceDemo](https://www.saucedemo.com/) demo e-commerce application.

The goal is to validate key user journeys and essential application functionalities through automated end-to-end tests.

## Tech Stack

- **Playwright** – browser automation and test execution
- **JavaScript** – test implementation
- **Node.js & npm** – runtime and package management
- **Git & GitHub** – version control and source code management
- **GitHub Actions** – Continuous Integration (CI)

## Test Coverage

The project currently includes **15 automated test cases** across four functional areas.

| Module | Test Cases | Scenarios |
|---|---:|---|
| Login | 4 | Valid credentials, invalid credentials, locked user, empty fields |
| Inventory | 4 | Page title, product count, sorting by name, sorting by price |
| Shopping Cart | 3 | Add product, remove product, add multiple products |
| Checkout | 4 | Successful checkout, required first name, last name and postal code |
| **Total** | **15** | |

## Framework Design

The project follows the **Page Object Model (POM)** design pattern to separate page interactions from test logic.

```text
playwright-ui-automation-portfolio/
│
├── .github/
│   └── workflows/
│       └── playwright.yml
│
├── documentation/
│
├── pages/
│   ├── LoginPage.js
│   ├── InventoryPage.js
│   ├── CartPage.js
│   └── CheckoutPage.js
│
├── test-data/
│   └── users.js
│
├── tests/
│   ├── login/
│   │   └── login.spec.js
│   ├── inventory/
│   │   └── inventory.spec.js
│   ├── cart/
│   │   └── cart.spec.js
│   └── checkout/
│       └── checkout.spec.js
│
├── .gitignore
├── package.json
├── package-lock.json
├── playwright.config.js
└── README.md
```

### Key Implementation Features

- Reusable page objects and methods.
- Centralised test data.
- Positive and negative test scenarios.
- Element locators and user interaction methods.
- Assertions to validate expected application behaviour.
- HTML test reporting.
- Automated test execution through GitHub Actions.

## Running the Tests Locally

### 1. Clone the repository

```bash
git clone https://github.com/ro-ta/playwright-ui-automation-portfolio.git