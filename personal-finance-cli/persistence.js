
// @ts-check

const { writeFile, readFile } = require("node:fs/promises");
const path = require("node:path");

const DATA_FILE = path.join(__dirname, "data.json");

/**
 * @typedef {Object} StoredAccount
 * @property {string} id
 * @property {string} type
 * @property {number} balance
 */

/**
 * @typedef {Object} StoredTransaction
 * @property {string} id
 * @property {string} accountId
 * @property {number} amount
 * @property {string} category
 * @property {string} date
 * @property {string} currency
 */

/**
 * Save accounts and transactions to a JSON file.
 *
 * @param {InstanceType<typeof import("./account")>[]} accounts
 * @param {InstanceType<typeof import("./transactions")>[]} transactions
 * @returns {Promise<void>}
 */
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

/**
 * Load saved data and reconstruct class instances.
 *
 * @param {typeof import("./account")} Account
 * @param {typeof import("./transactions")} Transaction
 * @returns {Promise<{
 *   accounts: InstanceType<typeof import("./account")>[],
 *   transactions: InstanceType<typeof import("./transactions")>[]
 * }>}
 */
async function loadData(Account, Transaction) {
    const content = await readFile(DATA_FILE, "utf-8");

    /** @type {{accounts: StoredAccount[], transactions: StoredTransaction[]}} */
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
