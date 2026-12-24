class Transaction {
    id: string;
    accountId: string;
    amount: number;
    category: string;
    date: string;
    currency: string;

    constructor(
        id: string,
        accountId: string,
        amount: number,
        category: string,
        date: string,
        currency: string
    ) {
        this.id = id;
        this.accountId = accountId;
        this.amount = amount;
        this.category = category;
        this.date = date;
        this.currency = currency;
    }
}

module.exports = Transaction;