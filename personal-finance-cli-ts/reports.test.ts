interface TestTransaction {
    id: string;
    category: string;
    amountGHS: number;
    date: string;
}

interface ReportsModule {
    calculateSpendingByCategory(
        transactions: { category: string; amountGHS: number }[]
    ): Record<string, number>;

    groupTransactionsByMonth(
        transactions: TestTransaction[]
    ): Map<string, TestTransaction[]>;

    calculateMonthlySpending(
        monthlyGroups: Map<string, { amountGHS: number }[]>
    ): Record<string, number>;
}

const test = require("node:test");
const assert = require("node:assert/strict");

const reports: ReportsModule = require("./reports.ts");

const {
    calculateSpendingByCategory,
    groupTransactionsByMonth,
    calculateMonthlySpending
} = reports;

// Shared test data: amounts are already converted into GHS.
const transactions: TestTransaction[] = [
    { id: "T001", category: "Food", amountGHS: 50, date: "2026-12-02" },
    { id: "T002", category: "Transport", amountGHS: 20, date: "2026-12-03" },
    { id: "T003", category: "Food", amountGHS: 30, date: "2026-12-04" },
    { id: "T004", category: "Food", amountGHS: 40, date: "2026-11-15" }
];

test("calculateSpendingByCategory adds amounts for each category", () => {
    const result = calculateSpendingByCategory(transactions);

    assert.deepStrictEqual(result, {
        Food: 120,
        Transport: 20
    });
});

test("calculateSpendingByCategory returns an empty object for no transactions", () => {
    const result = calculateSpendingByCategory([]);

    assert.deepStrictEqual(result, {});
});

test("groupTransactionsByMonth groups transactions by YYYY-MM", () => {
    const result = groupTransactionsByMonth(transactions);

    assert.strictEqual(result.size, 2);

    const decemberTransactions = result.get("2026-12");
    if (!decemberTransactions) {
    throw new Error("December transactions were not found.");
}
    assert.deepStrictEqual(
        decemberTransactions.map(transaction => transaction.id),
        ["T001", "T002", "T003"]
    );
});

test("groupTransactionsByMonth includes November transactions", () => {
    const result = groupTransactionsByMonth(transactions);

    const novemberTransactions = result.get("2026-11");
    if (!novemberTransactions) {
    throw new Error("November transactions were not found.");
}
    assert.deepStrictEqual(
        novemberTransactions.map(transaction => transaction.id),
        ["T004"]
    );
});

test("groupTransactionsByMonth returns an empty Map for no transactions", () => {
    const result = groupTransactionsByMonth([]);

    assert.strictEqual(result.size, 0);
});

test("calculateMonthlySpending calculates the total for each month", () => {
    const monthlyGroups = groupTransactionsByMonth(transactions);

    const result = calculateMonthlySpending(monthlyGroups);

    assert.deepStrictEqual(result, {
        "2026-12": 100,
        "2026-11": 40
    });
});

test("calculateMonthlySpending returns an empty object for an empty Map", () => {
    const result = calculateMonthlySpending(new Map());

    assert.deepStrictEqual(result, {});
});

test("calculateSpendingByCategory correctly adds decimal amounts", () => {
    const decimalTransactions = [
        { category: "Food", amountGHS: 12.50 },
        { category: "Food", amountGHS: 7.25 },
        { category: "Transport", amountGHS: 5.50 }
    ];

    const result = calculateSpendingByCategory(decimalTransactions);

    assert.deepStrictEqual(result, {
        Food: 19.75,
        Transport: 5.50
    });
});

test("calculateSpendingByCategory handles zero-value transactions", () => {
    const zeroTransactions = [
        { category: "Food", amountGHS: 0 },
        { category: "Food", amountGHS: 25 }
    ];

    const result = calculateSpendingByCategory(zeroTransactions);

    assert.deepStrictEqual(result, {
        Food: 25
    });
});

test("calculateMonthlySpending keeps different months independent", () => {
    const monthlyGroups = new Map([
        ["2026-10", [{ amountGHS: 100 }, { amountGHS: 50 }]],
        ["2026-11", [{ amountGHS: 30 }, { amountGHS: 20 }]],
        ["2026-12", [{ amountGHS: 75 }]]
    ]);

    const result = calculateMonthlySpending(monthlyGroups);

    assert.deepStrictEqual(result, {
        "2026-10": 150,
        "2026-11": 50,
        "2026-12": 75
    });
});