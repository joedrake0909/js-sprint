interface ReportTransaction {
    category: string;
    amountGHS: number;
    date: string;
}


function calculateSpendingByCategory(transactions: ReportTransaction[]): Record<string, number> {
   
   const totals = transactions.reduce<Record<string, number>>(( acc, transaction) => {
    const { category, amountGHS } = transaction;

    if(!acc[category]) {
        acc[category] = 0;
    }

    acc[category] += amountGHS;

    return acc;
   }, {});

   return totals;
}



function groupTransactionsByMonth(transactions: ReportTransaction[]): Map<string, ReportTransaction[]> {
    
    const grouped = new Map<string, ReportTransaction[]>();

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



function calculateMonthlySpending(monthlyGroups: Map<string, ReportTransaction[]>): Record<string, number> {
    
    const monthlyTotals: Record<string, number> = {};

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