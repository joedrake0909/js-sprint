

const { writeFile, readFile } = require("node:fs/promises");
const path = require("node:path");

const DATA_FILE = path.join(__dirname, "data.json");

interface StoredAccount {
    id: string;
    type: string;
    balance: number;
}

interface StoredTransaction {
    id: string;
    accountId: string;
    amount: number;
    category: string;
    date: string;
    currency: string;
}


interface AccountLike {
    id: string;
    type: string;
    getBalance(): number;
}


interface TransactionLike {
    id: string;
    accountId: string;
    amount: number;
    category: string;
    date: string;
    currency: string;
}

interface AccountConstructor {
    new(id: string, type: string, balance: number): AccountLike;
}

interface TransactionConstructor {
    new(
        id: string,
        accountId: string,
        amount: number,
        category: string,
        date: string,
        currency: string
    ): TransactionLike;
}




async function saveData(
    accounts: AccountLike[],
    transactions: StoredTransaction[]
): Promise<void> {
    const data = {
        accounts: accounts.map(account => ({
            id: account.id,
            type: account.type,
            balance: account.getBalance()
        })),
        transactions
    };

    await writeFile(DATA_FILE, JSON.stringify(data, null, 2));
}


function isRecord(value: unknown): value is Record<string, unknown> {
    return typeof value === "object" && value !== null && !Array.isArray(value);
}


function isStoredAccount(value: unknown): value is StoredAccount {
    return (
        isRecord(value) &&
        typeof value.id === "string" &&
        typeof value.type === "string" &&
        typeof value.balance === "number" &&
        Number.isFinite(value.balance)
    );
}


function isStoredTransaction(value: unknown): value is StoredTransaction {
    return (
        isRecord(value) &&
        typeof value.id === "string" &&
        typeof value.accountId === "string" &&
        typeof value.amount === "number" &&
        Number.isFinite(value.amount) &&
        typeof value.category === "string" &&
        typeof value.date === "string" &&
        typeof value.currency === "string"
    );
}



interface StoredData {
    accounts: StoredAccount[];
    transactions: StoredTransaction[];
}

function isStoredData(value: unknown): value is StoredData {
    return (
        isRecord(value) &&
        Array.isArray(value.accounts) &&
        value.accounts.every(isStoredAccount) &&
        Array.isArray(value.transactions) &&
        value.transactions.every(isStoredTransaction)
    );
}


async function loadData(
    Account: AccountConstructor,
    Transaction: TransactionConstructor
): Promise<{ accounts: AccountLike[]; transactions: TransactionLike[] }> {

    const content = await readFile(DATA_FILE, "utf-8");

    const data: unknown = JSON.parse(content);

    if (!isStoredData(data)) {
        throw new Error("Invalid data format in data.json");
    }

    const accounts = data.accounts.map(account =>
        new Account(account.id, account.type, account.balance)
    );

    const transactions = data.transactions.map(transaction =>
        new Transaction(
            transaction.id,
            transaction.accountId,
            transaction.amount,
            transaction.category,
            transaction.date,
            transaction.currency
        )
    );

    return { accounts, transactions };
}

module.exports = { saveData, loadData };
