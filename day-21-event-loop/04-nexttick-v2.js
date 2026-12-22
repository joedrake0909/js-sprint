console.log("Start");

process.nextTick(() => {
    console.log("NextTick A");

    process.nextTick(() => {
        console.log("NextTick B");
    });
});

Promise.resolve().then(() => {
    console.log("Promise A");
});

console.log("End");