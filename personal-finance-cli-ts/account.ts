
class Account {
    #balance: number;
    id: string;
    type: string;
    
    constructor(id: string, type: string, balance: number) {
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

    
    getBalance(): number {
        return this.#balance;
    }

    
    withdraw(amount: number): number {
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
