| Type | Arguments | Return Value | Description | Example |
| ------------------------------------ | --------- | ------------ | ------------------------------------------------------------- | -------------------------------------------- |
| ** 1. No Arguments, No Return Value ** | ❌ No | ❌ No | Function neither accepts input nor returns output.            | `function greet() { console.log("Hello"); }` |
| ** 2. Arguments, No Return Value **    | ✅ Yes | ❌ No | Function accepts input and directly prints / processes it.      | `function add(a,b){ console.log(a+b); }` |
| ** 3. No Arguments, Return Value **    | ❌ No | ✅ Yes | Function does not take input but returns a value.             | `function getNum(){ return 100; }` |
| ** 4. Arguments, Return Value **       | ✅ Yes | ✅ Yes | Function accepts input, processes it, and returns the result. | `function add(a,b){ return a+b; }` |




/*
1. No Arguments, No Return Value
function welcome() {
    console.log("Welcome to JavaScript");
}

welcome();

Output:

Welcome to JavaScript


2. Arguments, No Return Value
function multiply(a, b) {
    console.log(a * b);
}

multiply(5, 4);

Output:

20


3. No Arguments, Return Value
function getCompanyName() {
    return "Nagarro";
}

let company = getCompanyName();

console.log(company);

Output:

Nagarro



4. Arguments, Return Value
function multiply(a, b) {
    return a * b;
}

let result = multiply(5, 4);

console.log(result);

Output:

20

*/