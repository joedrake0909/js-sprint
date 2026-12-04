const { test } = require("node:test");
const assert = require("node:assert/strict");
const retry = require("../retry/retry");

test("retry succeeds after temporary failures", async () => {
    let attempts = 0;

    const result = await retry(async () => {
        attempts++;

        if (attempts < 3) {
            throw new Error("Temporary network failure");
        }

        return "Success";
    }, { retries: 3, baseMs: 1 });

    assert.equal(result, "Success");
    assert.equal(attempts, 3);
});