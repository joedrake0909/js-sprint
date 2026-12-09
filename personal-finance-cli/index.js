const Account = require("./account");
const Transaction = require("./transactions");
const { calculateSpendingByCategory, groupTransactionsByMonth } = require("./reports");


const cash = new Account("A001", "Cash", 500);


const transactions = [
    new Transaction("T001", "A001", 50, "Food", "2026-12-02", "GHS"),
    new Transaction("T002", "A002", 100, "Transport", "2026-12-03", "GHS"),
    new Transaction("T003", "A003", 200, "Food", "2026-12-04", "GHS"),
    new Transaction("T004", "A001", 30, "Utilities", "2026-12-05", "GHS"),
]

const report = calculateSpendingByCategory(transactions);
const monthlyReport = groupTransactionsByMonth(transactions);

console.log(transactions);
console.log(report);
console.log([...monthlyReport.entries()]);