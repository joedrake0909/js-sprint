console.log("1. Program Started");

function first() {
    console.log("2. First function Started");

    second();

    console.log("5. First function finished");
};

function second() {
    console.log("3. Second function Started");

    third();

    console.log("4. Second function finished");
}

function third() {
    console.log("Inside third function");
}

first();

console.log("6. Program  finished");
