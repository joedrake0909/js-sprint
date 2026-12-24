# Personal Finance CLI — TypeScript Edition

A TypeScript command-line application for managing financial accounts, recording transactions, converting multiple currencies, persisting financial data, and generating spending reports.

## Features

### 1. Account Management
- Account class supporting Cash, Mobile Money (MoMo), and Bank accounts.
- Private balance using JavaScript private fields.
- Balance retrieval through `getBalance()`.
- Withdrawal validation and error handling.

### 2. Transaction Management
- Creates financial transaction objects.
- Strongly typed transaction properties.
- Supports transaction IDs, account IDs, amounts, categories, dates, and currencies.

### 3. Multi-Currency Conversion
- Supports GHS, USD, and EUR.
- Reuses the Exchange Rate Tracker.
- Uses the existing retry mechanism for API failures.
- Converts transaction amounts into GHS.
- Preserves original transaction amounts and currencies.
- Validates transaction amounts and currencies.

### 4. JSON Persistence
- Saves accounts and transactions to `data.json`.
- Uses Node.js `fs/promises` for file operations.
- Serializes data using `JSON.stringify()`.
- Parses JSON and validates its structure before use.
- Uses `unknown` and custom type guards for runtime validation.
- Reconstructs Account and Transaction class instances.
- Restores private account balances through constructors.

### 5. Spending Reports
- Uses `reduce()` to calculate spending by category.
- Uses JavaScript `Map` to group transactions by month.
- Calculates monthly spending totals.
- Generates reports using GHS equivalents.

## Technologies

- TypeScript
- Node.js 24+
- CommonJS modules
- TypeScript strict mode
- Node.js native TypeScript support
- Node.js built-in test runner
- TypeScript interfaces and type aliases
- Type guards and type narrowing
- JavaScript classes and private fields
- Array methods (`map`, `reduce`, `every`)
- JavaScript `Map`
- JSON persistence

## Project Structure

```text
personal-finance-cli-ts/
├── account.ts
├── transactions.ts
├── reports.ts
├── persistence.ts
├── index.ts
├── reports.test.ts
├── data.json
├── package.json
├── package-lock.json
├── tsconfig.json
├── .gitignore
└── README.md
```

## Installation

Install dependencies:

```bash
npm install
```

## Running the Application

```bash
npm start
```

Node.js executes the TypeScript application using its native type-stripping support.

## Testing

Run the automated test suite:

```bash
npm test
```

The project includes 10 automated tests covering:

- Category spending calculations.
- Monthly transaction grouping.
- Monthly spending totals.
- Decimal calculations.
- Zero-value transactions.
- Empty arrays and Maps.

## Type Checking

Run strict TypeScript checking:

```bash
npm run typecheck
```

The TypeScript compiler checks the project without generating JavaScript output.

## TypeScript Configuration

The project uses:

- `strict: true`
- `noEmit: true`
- `noUncheckedIndexedAccess: true`
- `exactOptionalPropertyTypes: true`
- `erasableSyntaxOnly: true`

The application uses CommonJS modules and Node.js native TypeScript execution.

## Development Progress

- Wednesday Build: Core financial account and transaction features.
- Thursday Build 1: Multi-currency conversion.
- Thursday Build 2: JSON persistence and class reconstruction.
- Friday Build: Report calculations and automated testing.
- Saturday Build: JSDoc annotations and JavaScript static checking.
- Day 22: Full TypeScript conversion.

## Day 22 Verification

| Verification | Result |
|---|---|
| TypeScript compilation | 0 errors |
| Automated tests | 10/10 passed |
| Application execution | Successful |
| Node.js native TypeScript support | Successful |
| JSON persistence | Successful |
| Currency conversion | Successful |

## Future Improvements

- Improve transaction validation and error handling.
- Expand automated tests for persistence and currency conversion.
- Introduce stronger currency-specific types.
- Improve financial report formatting.
- Expand the CLI with additional account and transaction operations.
