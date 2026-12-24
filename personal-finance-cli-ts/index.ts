

const { getCurrentRates, getRateForCurrency } = require("../exchange-rate-tracker/rates");
const Account = require("./account.ts");
const Transaction = require("./transactions.ts");
const {
    calculateSpendingByCategory,
    groupTransactionsByMonth,
    calculateMonthlySpending
} = require("./reports.ts");
const { saveData, loadData } = require("./persistence.ts");

const accounts = [
    new Account("A001", "Cash", 500)
];

const transactions = [
    new Transaction("T001", "A001", 50, "Food", "2026-12-02", "GHS"),
    new Transaction("T002", "A002", 100, "Transport", "2026-12-03", "USD"),
    new Transaction("T003", "A003", 200, "Food", "2026-12-04", "EUR"),
    new Transaction("T004", "A001", 30, "Utilities", "2026-12-05", "GHS")
];




interface TransactionRecord {
    id: string;
    accountId: string;
    amount: number;
    category: string;
    date: string;
    currency: string;
}

interface ConvertedTransaction extends TransactionRecord {
    amountGHS: number;
}


function convertTransactions(
    transactions: TransactionRecord[],
    rates: Record<string, number>
): ConvertedTransaction[] {
    if (!Array.isArray(transactions)) {
        throw new Error("Transactions must be an array.");
    }

    const supportedCurrencies = ["GHS", "USD", "EUR"];
    const convertedTransactions: ConvertedTransaction[] = [];

    for (const transaction of transactions) {
        if (!transaction || typeof transaction !== "object") {
            throw new Error("Invalid transaction.");
        }

        if (!Number.isFinite(transaction.amount)) {
            throw new Error("Transaction amount must be a finite number.");
        }

        if (!supportedCurrencies.includes(transaction.currency)) {
            throw new Error("Unsupported transaction currency.");
        }

        if (transaction.currency === "GHS") {
            convertedTransactions.push({
                ...transaction,
                amountGHS: transaction.amount
            });
        } else {
            const rate = getRateForCurrency(rates, transaction.currency);

            convertedTransactions.push({
                ...transaction,
                amountGHS: transaction.amount * rate
            });
        }
    }

    return convertedTransactions;
}

async function main() {
    // Save the current records.
    await saveData(accounts, transactions);

    // Load and reconstruct the saved records.
    const loaded = await loadData(Account, Transaction);

    // Retrieve exchange rates.
    const { rates } = await getCurrentRates();

    // Convert and generate reports.
    const convertedTransactions = convertTransactions(
        loaded.transactions,
        rates
    );

    const categoryReport = calculateSpendingByCategory(convertedTransactions);
    const monthlyGroups = groupTransactionsByMonth(convertedTransactions);
    const monthlyTotals = calculateMonthlySpending(monthlyGroups);

    console.log("Loaded Accounts:", loaded.accounts);
    console.log("Loaded Transactions:", loaded.transactions);
    console.log("Monthly Spending (GHS):", monthlyTotals);
    console.log("Spending by Category (GHS):", categoryReport);
    console.log("Converted Transactions:", convertedTransactions);
}

main().catch(error => {
    console.error("Application error:", error.message);
});
