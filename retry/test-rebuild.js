const retry = require("./rebuild-retry");

async function main() {
  const controller = new AbortController();

  setTimeout(() => {
    console.log("Cancelling retry...");
    controller.abort(new Error("Operation cancelled"));
  }, 500);

  try {
    await retry(async () => {
      console.log("Request failed");
      throw new Error("Temporary failure");
    }, {
      retries: 3,
      baseMs: 3000,
      signal: controller.signal,
    });
  } catch (error) {
    console.log("Caught:", error.message);
  }
}

main();