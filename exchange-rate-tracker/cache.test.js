const { test } = require("node:test");
const assert = require("node:assert/strict");
const { readCache, getCurrentRates } =  require("./rates");
const { writeFile, mkdtemp, rm } = require("node:fs/promises");
const os = require("node:os");
const path = require("node:path");

test("readCache returns fresh cached data", async () => {

    const tempDir = await mkdtemp(path.join(os.tmpdir(), "rates-test-"));

    try {
        const cacheFile = path.join(tempDir, "rates-cache.json");

        const now = Date.now();

        const cachedData = {

            fetchedAt: now - 20 * 60 * 1000,
            rates: {
                GHS: 11.8,
                EUR: 0.92
            }
            
        };

        await writeFile(cacheFile, JSON.stringify(cachedData));
        const result = await readCache(now, cacheFile);
        assert.deepEqual(result, cachedData);
    } finally {
        await rm(tempDir, { recursive: true, force: true });
    }
});

test("readCache rejects expired cached data", async () => {

    const tempDir = await mkdtemp(path.join(os.tmpdir(), "rates-test-"));

    try {
        const cacheFile = path.join(tempDir, "rates-cache.json");

        const now = Date.now();

        const cachedData = {
            fetchedAt: now - 2 * 60 * 60 * 1000,
            rates: {
                GHS: 11.8,
                EUR: 0.92
            }
        };

        await writeFile(cacheFile, JSON.stringify(cachedData));
        const result = await readCache(now, cacheFile);

        assert.equal(result, null);
    } finally {
        await rm(tempDir, { recursive: true, force: true });
    }
});


test("readCache rejects invalid JSON", async () => {
    const tempDir = await mkdtemp(path.join(os.tmpdir(), "rates-test-"));

    try {
        const cacheFile = path.join(tempDir, "rates-cache.json");
        await writeFile(cacheFile, "{ invalid json }");
        const result = await readCache(Date.now(), cacheFile);

        assert.equal(result, null);

    } finally {
        await rm(tempDir, { recursive: true, force: true });
    }
});


test("readCache rejects invalid exchange rates", async () => {
    const tempDir = await mkdtemp(path.join(os.tmpdir(), "rates-test-"));

    try {
        const cacheFile = path.join(tempDir, "rates-cache.json");
        const cachedData = {
        fetchedAt: Date.now(),
        rates: {
            GHS: -11.8,
            EUR: 0.92
            }
        };

        await writeFile(cacheFile, JSON.stringify(cachedData));
        const result = await readCache(Date.now(), cacheFile);

        assert.equal(result, null);

    } finally {
        await rm(tempDir, { recursive: true, force: true });
    }
});


test("readCache handles a missing cache file", async () => {
    const tempDir = await mkdtemp(path.join(os.tmpdir(), "rates-test-"));

    try {
        const cacheFile = path.join(tempDir, "rates-cache.json");
        const result = await readCache(Date.now(), cacheFile);
        assert.equal(result, null);
    } finally {
        await rm(tempDir, { recursive: true, force: true });
    }
});

test("readCache rejects future timestamps", async () => {
    const tempDir = await mkdtemp(path.join(os.tmpdir(), "rates-test-"));

    try {
        const now = Date.now();
        const cacheFile = path.join(tempDir, "rates-cache.json");
        const cachedData = {
            fetchedAt: now + 60 * 60 * 1000,
            rates: {
                GHS: 11.8,
                EUR: 0.92
            }
        };
    
        await writeFile(cacheFile, JSON.stringify(cachedData));
        const result = await readCache(now, cacheFile);
        assert.equal(result, null);
    } finally {
        await rm(tempDir, { recursive: true, force: true });
    }
});


test("getCurrentRates uses fresh cache without fetching from network", async () => {
    const cachedData = {
        fetchedAt: Date.now(),
        rates: {
            GHS: 11.8,
            EUR: 0.92
        }
    };

    const fakeCacheReader = async () => {
        return cachedData;
    };

    let networkCalled = false;

    const fakeRateFetcher = async () => {
        networkCalled = true;

        return {
            GHS: 12.0,
            EUR: 0.93
        };
    };

    let cacheWritten = false;

    const fakeCacheWriter = async () => {
        cacheWritten = true;
    };

    const result = await getCurrentRates(
    fakeCacheReader,
    fakeRateFetcher,
    fakeCacheWriter
);

    assert.deepEqual(result, {
        rates: cachedData.rates,
        fetchedAt: cachedData.fetchedAt,
        source: "Cache"
    });

    assert.equal(networkCalled, false);
    assert.equal(cacheWritten, false);
});


test("getCurrentRates fetches from network when cache is unavailable", async () => {
    let networkCalled = false;
    let cacheWritten = false;

    const fakeCacheReader = async () => null;

    const fakeRateFetcher = async () => {
        networkCalled = true;
        return {
            GHS: 12.0,
            EUR: 0.93
        };
    };

    const fakeCacheWriter = async () => {
        cacheWritten = true;
    };

    const result = await getCurrentRates(
        fakeCacheReader,
        fakeRateFetcher,
        fakeCacheWriter
    );

    assert.deepEqual(result.rates, {
        GHS: 12.0,
        EUR: 0.93
    });
    assert.equal(result.source, "Network");
    assert.equal(networkCalled, true);
    assert.equal(cacheWritten, true);
});