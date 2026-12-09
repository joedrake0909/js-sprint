// Define a function that creates a financial transaction.
function createTransaction(id, accountId, amount, category, date, currency) {
    return {
        id: id,
        accountId: accountId,
        amount: amount,
        category: category,
        date: date,
        currency: currency
    }
}

module.exports = createTransaction;

