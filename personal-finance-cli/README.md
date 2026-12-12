# Personal Finance CLI

A JavaScript command-line project for managing financial accounts, recording transactions, and generating spending reports.

## Wednesday Build — Core Features

### 1. Account Management
- Account class supporting Cash, Mobile Money (MoMo), and Bank accounts.
- Private balance using JavaScript private fields.
- Balance retrieval through `getBalance()`.
- Withdrawal validation and error handling.

### 2. Transaction Management
- Creates financial transaction objects.
- Each transaction contains:
  - `id`
  - `accountId`
  - `amount`
  - `category`
  - `date`
  - `currency`

### 3. Spending Reports
- Uses JavaScript `reduce()` to calculate spending by category.
- Uses JavaScript `Map` to group transactions by month.

## Project Structure

```text
personal-finance-cli/
├── account.js
├── transactions.js
├── reports.js
├── index.js
├── package.json
└── README.md
```

## Technologies
- JavaScript
- Node.js
- CommonJS modules
- Array methods (`reduce`)
- JavaScript `Map`
- Error handling

## Running the Project

```bash
node index.js
```

## Current Status

- Wednesday Build: Core features complete.
- Thursday Build 1: Multi-currency conversion complete.
- Thursday Build 2: JSON persistence and class reconstruction complete.

Upcoming development:
- Automated tests.
- Type checking with JSDoc and // @ts-check.

### 4. Multi-Currency Conversion
- Supports GHS, USD, and EUR.
- Reuses the Exchange Rate Tracker.
- Uses the existing retry mechanism for API failures.
- Converts transaction amounts into GHS.
- Preserves original transaction amounts and currencies.
- Validates transaction input, amounts, and currencies.
- Generates monthly and category reports using GHS equivalents.

### 5. JSON Persistence
- Saves accounts and transactions to data.json.
- Uses Node.js fs/promises for file operations.
- Serializes data using JSON.stringify().
- Loads data using JSON.parse().
- Reconstructs Account and Transaction class instances.
- Restores private account balances through constructors.
