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
- Friday Build: Report calculations and automated testing complete.
- Saturday Build: JSDoc annotations and TypeScript static checking complete.

### Testing
- Uses Node.js built-in test runner.
- Includes 9 automated tests covering category spending, monthly grouping, decimal amounts, zero-value transactions, and empty collections.
- All 9 tests currently pass.

Run tests:

```bash
npm test
```

### Static Type Checking
- Uses JSDoc annotations to describe function parameters and return types.
- Uses `// @ts-check` to enable JavaScript type checking.
- Uses TypeScript with `--checkJs` and `--noEmit` to identify type errors without compiling JavaScript files.

Run type checking:

```bash
npx tsc --allowJs --checkJs --noEmit --target ES2022 --module Node16 --moduleResolution Node16 --types node --strict false persistence.js reports.js account.js transactions.js index.js
```

### Upcoming Development
- Final application verification.
- Final project review and Git commit.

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
