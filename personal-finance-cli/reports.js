function calculateSpendingByCategory(transactions) {
   const totals = transactions.reduce((acc, transaction) => {
    const { category, amount} = transaction;

    if(!acc[category]) {
        acc[category] = 0;
    }

    acc[category] += amount;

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



module.exports = { calculateSpendingByCategory, groupTransactionsByMonth };