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
- Save daily exchange-rate snapshots in `history.json`.
- Compare current exchange rates against the previous day's rates.
- Set custom exchange-rate thresholds and receive alerts when exceeded.
- Run automated tests using Node.js's built-in test runner.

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

### Compare Daily Exchange Rates

```bash
node rates.js change
```

Compares today's exchange rates with the previous day's saved rates and reports whether each rate increased, decreased, or remained unchanged.

### Set Exchange-Rate Alerts

```bash
node rates.js alert USD 16.5
node rates.js alert EUR 13.5
```

The alert command accepts:

- A supported currency (`USD` or `EUR`).
- A positive exchange-rate threshold in GHS.

The application retrieves the current rate and compares it against the specified threshold.

- If the rate exceeds the threshold, an alert is displayed.
- If the rate is at or below the threshold, a no-alert message is displayed.

Example output:

```text
ALERT: 1 USD = 11.8742 GHS (above threshold of 10 GHS).
```

```text
No alert: 1 USD = 11.8742 GHS (at or below threshold of 16.5 GHS).
```

## Caching Behaviour

- Successful API responses are saved in `rates-cache.json`.
- Cached data remains valid for one hour.
- Fresh cached data is reused without making another API request.
- Expired, missing, or invalid cache data triggers a fresh API request.
- If fresh rates cannot be retrieved, the application displays an error instead of using stale rates.
- The cache file is excluded from version control through `.gitignore`.

## Historical Rate Tracking

- Daily exchange-rate snapshots are saved in `history.json`.
- Each snapshot is identified by its date.
- Only one snapshot is saved per day.
- Historical snapshots are preserved for comparison.
- The `change` command compares the current day's rates with the previous day's rates.
- Changes are reported as increased, decreased, or unchanged.

The history file is generated at runtime and should not be committed if excluded by `.gitignore`.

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

## Automated Testing

The project uses Node.js's built-in test runner and assertion module. No external testing packages are required.

Run the complete test suite:

```bash
node --test
```

The automated tests cover:

### Cache Validation (`cache.test.js`)

- Returns fresh cached data.
- Rejects expired cached data.
- Handles invalid JSON.
- Rejects invalid exchange-rate values.
- Handles missing cache files.
- Rejects future cache timestamps.

### Cache and Network Selection (`cache.test.js`)

- Uses fresh cached data without fetching from the network.
- Fetches rates from the network when the cache is unavailable.
- Verifies that newly fetched rates are written to the cache.

### Retry Behaviour (`retry.test.js`)

- Verifies that temporary failures are retried.
- Confirms that the operation succeeds when a later attempt works.

The cache and network tests use dependency injection to replace real dependencies with controlled test functions. This allows the application logic to be tested without relying on live API requests or modifying the actual cache file.

## Project Structure

```text
exchange-rate-tracker/
├── rates.js
├── cache.test.js
├── retry.test.js
├── README.md
├── .gitignore
├── rates-cache.json  (generated at runtime)
└── history.json      (generated at runtime)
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
- V4: Save daily exchange-rate history and calculate daily changes.
- V5: Monitor exchange rates using user-defined thresholds and display alerts.
- V6: Implement automated testing for cache validation, cache/network selection, and retry behaviour.