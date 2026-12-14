// retry.js — ESM + CommonJS compatible
const sleep = (ms, signal) =>
  new Promise((resolve, reject) => {
    if (signal?.aborted) return reject(signal.reason ?? new Error("Aborted"));
    const t = setTimeout(resolve, ms);
    signal?.addEventListener("abort", () => {
      clearTimeout(t);
      reject(signal.reason ?? new Error("Aborted"));
    }, { once: true });
  });


async function retry(fn, {
  retries = 3,
  baseMs = 200,
  maxMs = 10_000,
  onRetry,
  shouldRetry = () => true,
  signal,
} = {}) {
  let lastError;
  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      return await fn(attempt);
    } catch (err) {
      lastError = err;
      if (attempt === retries || !shouldRetry(err)) throw err;

      // Full jitter: random between 0 and min(maxMs, baseMs * 2^attempt)
      const exp = Math.min(maxMs, baseMs * 2 ** attempt);
      const delay = Math.random() * exp;

      onRetry?.(err, attempt + 1, delay);
      await sleep(delay, signal);
    }
  }
  throw lastError; // unreachable in practice
}

module.exports = retry;