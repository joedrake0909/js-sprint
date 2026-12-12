const { getCurrentRates, getRateForCurrency } = require("../exchange-rate-tracker/rates")
const Account = require("./account");
const Transaction = require("./transactions");
const { calculateSpendingByCategory, groupTransactionsByMonth, calculateMonthlySpending } = require("./reports");


const cash = new Account("A001", "Cash", 500);


const transactions = [
    new Transaction("T001", "A001", 50, "Food", "2026-12-02", "GHS"),
    new Transaction("T002", "A002", 100, "Transport", "2026-12-03", "USD"),
    new Transaction("T003", "A003", 200, "Food", "2026-12-04", "EUR"),
    new Transaction("T004", "A001", 30, "Utilities", "2026-12-05", "GHS"),
]

function convertTransactions(transactions, rates) {

    if (!Array.isArray(transactions)) {
        throw new Error("Transactions must be an array.");
    }
    const convertedTransactions = [];
    
    for (const transaction of transactions) {
        if (!transaction || typeof transaction !== "object") {
            throw new Error("Invalid transaction.");
        }

        if (!Number.isFinite(transaction.amount)) {
            throw new Error("Transaction amount must be a finite number.");
        }

        const supportedCurrencies = ["GHS", "USD", "EUR"];

        if (!supportedCurrencies.includes(transaction.currency)) {
            throw new Error("Unsupported transaction currency.");
}

        if (transaction.currency === "GHS") {
            convertedTransactions.push({
                ...transaction,
                amountGHS : transaction.amount
            })
        } else {
            const rate = getRateForCurrency(rates, transaction.currency);
            const amountGHS = transaction.amount * rate;
            convertedTransactions.push({
                ...transaction,
                amountGHS
            });
        }
    }
    return convertedTransactions;
}

async function main() {
    const result = await getCurrentRates();
    const { rates } = result;
    const convertedTransactions = convertTransactions(transactions, rates);
    const report = calculateSpendingByCategory(convertedTransactions);
    const monthlyReport = groupTransactionsByMonth(convertedTransactions);
    const monthlyTotals = calculateMonthlySpending(monthlyReport);
    console.log("Monthly Spending Totals (GHS):", monthlyTotals);

    
    console.log("Spending by Category (GHS):", report);
    console.log("Converted Transactions:", convertedTransactions);

}



// Test 1: Empty transactions
console.log("Empty array test:", convertTransactions([], {}));

// Test 2: Reject invalid input
try {
    convertTransactions(null, {});
} catch (error) {
    console.log("Invalid input test:", error.message);
}

// Test 3: Original transaction must remain unchanged
const originalTransaction = {
    id: "T006",
    amount: 20,
    currency: "USD"
};

convertTransactions(
    [originalTransaction],
    { GHS: 12, EUR: 0.9 }
);

console.log(
    "Original unchanged:",
    !("amountGHS" in originalTransaction)
);

main()

try {
    convertTransactions([
        {
            id: "T005",
            amount: 100,
            currency: "GBP"
        }
    ], {});

} catch (error) {
    console.log("Validation test:", error.message);
}





