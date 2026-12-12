 class Transaction {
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
