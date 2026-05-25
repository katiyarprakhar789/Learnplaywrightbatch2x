// Example 1: Number vs String
console.log("5 == '5':", 5 == "5");    // true  (loose: string "5" is coerced to number 5)
console.log("5 === '5':", 5 === "5");   // false (strict: number !== string)

// Example 2: Number vs Boolean
console.log("1 == true:", 1 == true);   // true  (loose: true is coerced to 1)
console.log("1 === true:", 1 === true);  // false (strict: number !== boolean)

console.log("0 == false:", 0 == false);   // true
console.log("0 === false:", 0 === false);  // false

// Example 3: Null vs Undefined
console.log("null == undefined:", null == undefined);   // true  (loose: they are considered equal)
console.log("null === undefined:", null === undefined);  // false (strict: different types)

// Example 4: Empty String vs Number
console.log("'' == 0:", "" == 0);     // true  (loose: empty string coerced to 0)
console.log("'' === 0:", "" === 0);    // false (strict: string !== number)
console.log("'0' == 0:", "0" == 0);    // true
console.log("'0' === 0:", "0" === 0);   // false

// Example 5: Array vs String
console.log("[1,2] == '1,2':", [1, 2] == "1,2");    // true  (loose: array coerced to string)
console.log("[1,2] === '1,2':", [1, 2] === "1,2");   // false (strict: object !== string)

// Example 6: Objects (same behavior in both)
let a = {};
let b = a;
console.log("a == b (same reference):", a == b);   // true
console.log("a === b (same reference):", a === b);  // true

console.log("{} == {}:", {} == {});    // false (different references)
console.log("{} === {}:", {} === {});   // false (different references)
