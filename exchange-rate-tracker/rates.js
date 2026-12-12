// Import the required modules.
const retry = require("../retry/retry");
const { readFile, writeFile } = require("node:fs/promises");
const path = require("node:path");
const CACHE_FILE = path.join(__dirname, "rates-cache.json");
const HISTORY_FILE = path.join(__dirname, "history.json");
const CACHE_TTL = 60 * 60 * 1000;
const API_URL = "https://open.er-api.com/v6/latest/USD";

function validateCommand() {

    // Read the command from the terminal (process.argv).
    const command = process.argv[2];
    if (command !== "show" &&
        command !== "change" &&
        command !== "alert"
    ) {
        console.log("Usage: node rates.js show | change | alert <currency> <threshold>");
        process.exit(1);
    }


    const currency = process.argv[3];
    const threshold = Number(process.argv[4]);

    if (
        command === "alert" &&
        (
            !currency ||
            !Number.isFinite(threshold) ||
            threshold <= 0
        )
    ) {
        console.log("Usage: node rates.js alert <currency> <positive-threshold>");
        process.exit(1);
    }

    if (
        command === "alert" &&
        currency !== "USD" &&
        currency !== "EUR"
    ) {
        console.log("Supported currencies: USD, EUR");
        process.exit(1);
    }

    return {
        command,
        currency,
        threshold
    };
}


// Check whether a fresh cache exists and is valid (less than 1 hour old).
async function readCache(now = Date.now(), cacheFile = CACHE_FILE) {

    try {
        const data = await readFile(cacheFile, "utf-8");
        const cache = JSON.parse(data);

        if (!Number.isFinite(cache.fetchedAt) ||
            !cache.rates ||
            !Number.isFinite(cache.rates.GHS) ||
            !Number.isFinite(cache.rates.EUR) ||
            cache.rates.GHS <= 0 ||
            cache.rates.EUR <= 0) {
            return null;
        }

        const age = now - cache.fetchedAt;

        if (age < 0 || age >= CACHE_TTL) {
            throw new Error("Cache is too old");
        }
        return cache;

    } catch (error) {
        return null;
    }
}


async function readHistory() {
    let historyData;

    try {
        historyData = await readFile(HISTORY_FILE, "utf-8");
    } catch (error) {
        if (error.code === "ENOENT") {
            return {};
        }
        throw error;
    }

    let history;

    try {
        history = JSON.parse(historyData);
    } catch (error) {
        throw new Error("history.json contains invalid JSON.", {
            cause: error,
        });
    }

    if (
        !history ||
        typeof history !== "object" ||
        Array.isArray(history)
    ) {
        throw new Error("Invalid history structure.");
    }

    for (const [date, rates] of Object.entries(history)) {
        if (
            !/^\d{4}-\d{2}-\d{2}$/.test(date) ||
            !rates ||
            typeof rates !== "object" ||
            Array.isArray(rates) ||
            !Number.isFinite(rates.GHS) ||
            !Number.isFinite(rates.EUR) ||
            rates.GHS <= 0 ||
            rates.EUR <= 0
        ) {
            throw new Error(`Invalid historical data for ${date}.`);
        }
    }

    return history;
}


async function saveDailySnapshot(rates) {
    const history = await readHistory();
    const today = new Date().toISOString().slice(0, 10);

    if (history[today]) {
        return;
    }

    history[today] = rates;
    await writeFile(HISTORY_FILE, JSON.stringify(history, null, 2));

}

function getDirection(difference) {
    if (difference > 0) {
        return "Increased";
    } else if (difference < 0) {
        return "Decreased";
    } else {
        return "Unchanged";
    }
}

async function showDailyChange() {
    const history = await readHistory();
    const today = new Date().toISOString().slice(0, 10);

    const yesterdayDate = new Date();
    yesterdayDate.setUTCDate(yesterdayDate.getUTCDate() - 1);

    const yesterday = yesterdayDate.toISOString().slice(0, 10);

    if (!history[today] || !history[yesterday]) {
        console.log("Unable to calculate daily change. Missing snapshot for today or yesterday.");
        return;
    }

    const todayRates = history[today];
    const yesterdayRates = history[yesterday];

    const ghsDifference = todayRates.GHS - yesterdayRates.GHS;
    const ghsPercentage = (ghsDifference / yesterdayRates.GHS) * 100;

    const todayEurToGhs = todayRates.GHS / todayRates.EUR;
    const yesterdayEurToGhs = yesterdayRates.GHS / yesterdayRates.EUR;

    const eurDifference = todayEurToGhs - yesterdayEurToGhs;
    const eurPercentage = (eurDifference / yesterdayEurToGhs) * 100;

    const ghsDirection = getDirection(ghsDifference);
    const eurDirection = getDirection(eurDifference);

    console.log(
        `USD -> GHS: ${ghsDirection} (${ghsDifference >= 0 ? "+" : ""}${ghsDifference.toFixed(4)}, ${ghsPercentage >= 0 ? "+" : ""}${ghsPercentage.toFixed(2)}%)`
    );

    console.log(
        `EUR -> GHS: ${eurDirection} (${eurDifference >= 0 ? "+" : ""}${eurDifference.toFixed(4)}, ${eurPercentage >= 0 ? "+" : ""}${eurPercentage.toFixed(2)}%)`
    );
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

function getRateForCurrency(rates, currency) {
    if (currency === "USD") {
        return rates.GHS;
    } else if (currency === "EUR") {
        return rates.GHS / rates.EUR;
    }

    throw new Error(`Unsupported currency: ${currency}`);
}

async function getCurrentRates(cacheReader = readCache,
    rateFetcher = fetchRates,
    cacheWriter = writeFile
    ) {
    let rates;
    let fetchedAt;
    let source;

    const cache = await cacheReader();

    if (cache) {
        rates = cache.rates;
        fetchedAt = cache.fetchedAt;
        source = "Cache";
    } else {
        try {
            console.log("No fresh cache. Fetching from API...");

            rates = await rateFetcher();
            fetchedAt = Date.now();
            source = "Network";

            const cacheData = { rates, fetchedAt };

            await cacheWriter(CACHE_FILE, JSON.stringify(cacheData, null, 2));

        } catch (error) {
            throw new Error(
                "Unable to retrieve fresh exchange rates. Please check your internet connection and try again.",
                { cause: error }
            );
        }

    }

    return { rates, fetchedAt, source };
}


async function showAlert(currency, threshold) {
    const { rates } = await getCurrentRates();
    const currentRate = getRateForCurrency(rates, currency);

    if (currentRate > threshold) {
        console.log(
            `ALERT: 1 ${currency} = ${currentRate.toFixed(4)} GHS (above threshold of ${threshold} GHS).`
        );
    } else {
        console.log(
            `No alert: 1 ${currency} = ${currentRate.toFixed(4)} GHS (at or below threshold of ${threshold} GHS).`
        );
    }
}

async function main() {
    const { rates, fetchedAt, source } = await getCurrentRates();

    await saveDailySnapshot(rates);

    const eurToGhs = rates.GHS / rates.EUR;
    const formattedDate = new Date(fetchedAt).toLocaleString();

    console.log("\nExchange Rates (Base: USD)");
    console.log("---------------------------");
    console.log(`1 USD = ${rates.GHS.toFixed(4)} GHS`);
    console.log(`1 EUR = ${eurToGhs.toFixed(4)} GHS`);

    console.log(`\nLast fetched: ${formattedDate}`);
    console.log(`Source: ${source}`);

};

async function runCommand({command, currency, threshold }) {
    try {
        if (command === "show") {
            await main();
        } else if (command === "change") {
            await showDailyChange();
        } else if (command === "alert") {
            await showAlert(currency, threshold);
        }
    } catch (error) {
        console.error(`Error: ${error.message}`);
        process.exitCode = 1;
    }
}


if (require.main === module) {
    const args = validateCommand();
    runCommand(args);
}

module.exports = {
    readCache,
    getCurrentRates,
    getRateForCurrency
};