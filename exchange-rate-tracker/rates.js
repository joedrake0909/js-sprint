// Import the required modules.
const retry = require("../retry/retry");
const { readFile, writeFile } = require("node:fs/promises");
const path = require("node:path");
const CACHE_FILE = path.join(__dirname, "rates-cache.json");
const CACHE_TTL = 60 * 60 * 1000;
const API_URL = "https://open.er-api.com/v6/latest/USD";

// Read the command from the terminal (process.argv).
const command = process.argv[2];
if (command !== "show") {
    console.log("Usage: node rates.js show");
    process.exit(1);
}

// Check whether a fresh cache exists and is valid (less than 1 hour old).
async function readCache() {

    try {
        const data = await readFile(CACHE_FILE, "utf-8");
        const cache = JSON.parse(data);

        if (!Number.isFinite(cache.fetchedAt) ||
            !cache.rates ||
            !Number.isFinite(cache.rates.GHS) ||
            !Number.isFinite(cache.rates.EUR) ||
            cache.rates.GHS <= 0 ||
            cache.rates.EUR <= 0) {
            return null;
        }

        const age = Date.now() - cache.fetchedAt;

        if (age < 0 || age >= CACHE_TTL) {
            throw new Error("Cache is too old");
        }
        return cache;

    } catch (error) {
        return null;
    }
}



// If no fresh cache exists, fetch rates from the API using the retry().
async function fetchRates() {
    return retry(async () => {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error(`HTTP error: ${response.status}`);
        }

        const data = await response.json();

        if (data.result !== "success" ||
            data.base_code !== "USD" ||
            !data.rates
        ) {
            throw new Error("Invalid API response");
        }

       if (
            !Number.isFinite(data.rates.GHS) ||
            !Number.isFinite(data.rates.EUR) ||
            data.rates.GHS <= 0 ||
            data.rates.EUR <= 0
        ) {
            throw new Error("Invalid exchange-rate values");
        }

        return {
            GHS: data.rates.GHS,
            EUR: data.rates.EUR,
        };

    });
    
}


async function main() {
    let rates;
    let fetchedAt;
    let source;

    const cache = await readCache();

    if (cache) {
        rates = cache.rates;
        fetchedAt = cache.fetchedAt;
        source = "Cache";
    } else {
        try {
            console.log("No fresh cache. Fetching from API...");
            rates = await fetchRates();
            fetchedAt = Date.now();
            source = "Network";
            const cacheData = { rates, fetchedAt };
            await writeFile(CACHE_FILE, JSON.stringify(cacheData, null, 2));

        } catch (error) {
            console.error("Unable to retrieve fresh exchange rates at the moment");
            console.error("Please check your internet connection and try again");
            process.exitCode = 1;
            return;
        }
    }

    const eurToGhs = rates.GHS / rates.EUR;
    const formattedDate = new Date(fetchedAt).toLocaleString();

    console.log("\nExchange Rates (Base: USD)");
    console.log("---------------------------");
    console.log(`1 USD = ${rates.GHS.toFixed(4)} GHS`);
    console.log(`1 EUR = ${eurToGhs.toFixed(4)} GHS`);

    console.log(`\nLast fetched: ${formattedDate}`);
    console.log(`Source: ${source}`);

};

main();