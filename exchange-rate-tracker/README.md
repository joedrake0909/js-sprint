
# Exchange Rate Tracker CLI

A command-line application built with Node.js that retrieves USD exchange rates, converts EUR to GHS, and displays the latest exchange-rate information.

The application uses an API to retrieve exchange rates, implements retry logic for failed requests, and caches successful responses locally to reduce unnecessary API calls.

## Features

- Fetch live exchange rates using an external API.
- Display USD to GHS exchange rates.
- Calculate EUR to GHS exchange rates.
- Retry failed API requests using exponential backoff.
- Cache exchange rates locally for one hour.
- Reuse fresh cached data without making another API request.
- Validate API responses and cached exchange-rate data.
- Display the data source (Network or Cache).
- Handle network failures with user-friendly error messages.

## Requirements

- Node.js 18 or later.
- Internet connection for retrieving fresh exchange rates.

## Installation

1. Clone the repository:

   ```bash
   git clone <your-repository-url>
   ```

2. Navigate into the project directory:

   ```bash
   cd exchange-rate-tracker
   ```

3. Run the application:

   ```bash
   node rates.js show
   ```

No external npm packages are required. The application uses Node.js built-in modules and the built-in Fetch API.

## Usage

Display the latest exchange rates:

```bash
node rates.js show
```

Example output:

```text
Exchange Rates (Base: USD)
---------------------------
1 USD = 11.8809 GHS
1 EUR = 12.9384 GHS

Last fetched: 12/1/2026, 1:51:15 PM
Source: Network
```

The displayed exchange rates are illustrative and will change as market rates change.

## Caching Behaviour

- Successful API responses are saved in `rates-cache.json`.
- Cached data remains valid for one hour.
- Fresh cached data is reused without making another API request.
- Expired, missing, or invalid cache data triggers a fresh API request.
- If fresh rates cannot be retrieved, the application displays an error instead of using stale rates.
- The cache file is excluded from version control through `.gitignore`.

## API

The application uses the ExchangeRate-API public endpoint:

https://open.er-api.com/v6/latest/USD

The API provides exchange rates using USD as the base currency.

The application extracts:
- `GHS`: Ghanaian cedis per US dollar.
- `EUR`: Euros per US dollar.

EUR to GHS is calculated using the two USD-based rates.

## Retry Mechanism

The application reuses a custom `retry()` utility from the parent JavaScript sprint repository.

It implements:
- An initial request followed by up to three retries.
- Exponential backoff.
- Random jitter to prevent synchronized retry attempts.
- Response and exchange-rate validation within the retry operation.

## Project Structure

```text
exchange-rate-tracker/
├── rates.js
├── README.md
├── .gitignore
└── rates-cache.json  (generated at runtime, not committed)
```

The retry utility is imported from the parent repository:

```text
retry/
└── retry.js
```

## Current Scope

This version implements:
- V1: Fetch and display exchange rates.
- V2: Cache exchange rates for one hour.
- V3: Report whether rates came from the cache or network.

Historical rate tracking, percentage changes, price alerts, and automated tests are planned for future versions.
