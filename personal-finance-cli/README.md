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

Wednesday's core implementation is complete.

Upcoming development:
- Multi-currency transaction conversion.
- JSON data persistence.
- Automated tests.
- Type checking with JSDoc and `// @ts-check`.
