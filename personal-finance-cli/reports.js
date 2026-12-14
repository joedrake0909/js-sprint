// @ts-check

/**
 * @typedef {Object} ReportTransaction
 * @property {string} category
 * @property {number} amountGHS
 * @property {string} date
 */

/**
 * 
 * @param {ReportTransaction[]} transactions
 * @returns {Record<string, number>}
 */

function calculateSpendingByCategory(transactions) {
   /** @type {Record<string, number>} */
   const totals = transactions.reduce((/** @type {Record<string, number>} */ acc, transaction) => {
    const { category, amountGHS } = transaction;

    if(!acc[category]) {
        acc[category] = 0;
    }

    acc[category] += amountGHS;

    return acc;
   },
    /** @type {Record<string, number>} */
    {});

   return totals;
}


/**
 * @param {ReportTransaction[]} transactions
 * @returns {Map<string, ReportTransaction[]>}
 */
function groupTransactionsByMonth(transactions) {
    /** @type {Map<string, ReportTransaction[]>} */
    const grouped = new Map();

    for (const transaction of transactions) {
        const month = transaction.date.slice(0, 7);

        const monthTransactions = grouped.get(month);

    if (monthTransactions) {
        monthTransactions.push(transaction);
    } else {
        grouped.set(month, [transaction]);
    }
    }

    return grouped;

}


/**
 * @param {Map<string, ReportTransaction[]>} monthlyGroups
 * @returns {Record<string, number>}
 */
function calculateMonthlySpending(monthlyGroups) {
    /** @type {Record<string, number>} */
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