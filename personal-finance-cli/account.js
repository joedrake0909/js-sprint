
// @ts-check

class Account {
    #balance;

    /**
     * @param {string} id
     * @param {string} type
     * @param {number} balance
     */
    constructor(id, type, balance) {
        if (!Number.isFinite(balance)) {
            throw new Error("Starting balance must be a valid number.");
        }

        if (balance < 0) {
            throw new Error("Starting balance cannot be negative.");
        }

        this.id = id;
        this.type = type;
        this.#balance = balance;
    }

    /** @returns {number} */
    getBalance() {
        return this.#balance;
    }

    /**
     * @param {number} amount
     * @returns {number}
     */
    withdraw(amount) {
        if (!Number.isFinite(amount)) {
            throw new Error("Please enter a valid number value");
        }

        if (amount <= 0) {
            throw new Error("Withdrawal amount must be greater than zero.");
        }

        if (amount > this.#balance) {
            throw new Error("Insufficient funds for this withdrawal.");
        }

        this.#balance -= amount;
        return this.#balance;
    }
}

module.exports = Account;
