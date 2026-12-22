const crypto = require("node:crypto");

console.log("Program started");

crypto.pbkdf2("password", "salt", 200000, 64, "sha512", () => {
    console.log("Task 1 completed");
});

crypto.pbkdf2("password", "salt", 200000, 64, "sha512", () => {
    console.log("Task 2 completed");
});

console.log("Program finished");