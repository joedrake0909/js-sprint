const fs = require("node:fs");

console.log("1. Program started");

// Synchronous operation
const data = fs.readFileSync("sample.txt", "utf-8");
console.log("2. Sync read:", data);

console.log("3. Before async read");

// Asynchronous operation
fs.readFile("sample.txt", "utf-8", (err, data) => {
    if (err) throw err;
    console.log("5. Async read:", data);
});

console.log("4. Program finished");