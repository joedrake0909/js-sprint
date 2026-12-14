
// @ts-check

class Transaction {
    /**
     * @param {string} id
     * @param {string} accountId
     * @param {number} amount
     * @param {string} category
     * @param {string} date
     * @param {string} currency
     */
    constructor(id, accountId, amount, category, date, currency) {
        this.id = id;
        this.accountId = accountId;
        this.amount = amount;
        this.category = category;
        this.date = date;
        this.currency = currency;
    }
}

module.exports = Transaction;
