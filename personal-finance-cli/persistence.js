
const { writeFile, readFile } = require("node:fs/promises");
const path = require("node:path");

const DATA_FILE = path.join(__dirname, "data.json");


async function saveData(accounts, transactions) {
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

async function loadData(Account, Transaction) {
    const content = await readFile(DATA_FILE, "utf-8");
    const data = JSON.parse(content);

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
