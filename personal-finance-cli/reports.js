function calculateSpendingByCategory(transactions) {
   const totals = transactions.reduce((acc, transaction) => {
    const { category, amountGHS } = transaction;

    if(!acc[category]) {
        acc[category] = 0;
    }

    acc[category] += amountGHS;

    return acc;
   }, {});

   return totals;
}

function groupTransactionsByMonth(transactions) {
    const grouped = new Map();

    for (const transaction of transactions) {
        const month = transaction.date.slice(0, 7);

        if (!grouped.has(month)) {
            grouped.set(month, []);
        }

        grouped.get(month).push(transaction);

    }

    return grouped;

}

function calculateMonthlySpending(monthlyGroups) {
    const monthlyTotals = {};

    for (const [month, transactions] of monthlyGroups.entries()) {
        let total = 0;
        for (const transaction of transactions) {
            total += transaction.amountGHS;
        }
        monthlyTotals[month] = total;
    }
    return monthlyTotals;
}


module.exports = { calculateSpendingByCategory, groupTransactionsByMonth, calculateMonthlySpending };