// 1. null and undefined behave strangely
console.log("null == undefined:", null == undefined);   // true
console.log("null === undefined:", null === undefined);  // false

// 2. null only equals itself and undefined with ==
console.log("null == 0:", null == 0);           // false (surprising!)
console.log("null == false:", null == false);       // false
console.log("null == '':", null == "");            // false

// 3. undefined only equals itself and null with ==
console.log("undefined == 0:", undefined == 0);      // false
console.log("undefined == false:", undefined == false);  // false
console.log("undefined == '':", undefined == "");       // false

// 4. Arrays and objects convert to strings or numbers unexpectedly
console.log("[] == 0:", [] == 0);              // true  (empty array becomes "" then 0)
console.log("[] == false:", [] == false);          // true
console.log("[] == '':", [] == "");               // true
console.log("[1] == 1:", [1] == 1);              // true  (array becomes "1" then 1)
console.log("[1,2] == '1,2':", [1, 2] == "1,2");      // true

// 5. Empty array is not equal to empty object
console.log("[] == {}:", [] == {});              // false
console.log("[] == ![]:", [] == ![]);              // true  ([] -> "" -> 0, ![] -> false -> 0)

// 6. Strings with spaces convert to numbers
console.log("' \\t\\r\\n' == 0:", " \t\r\n" == 0);   // true  (whitespace string becomes 0)

// 7. Objects with valueOf or toString
let obj = { valueOf: () => 1 };
console.log("obj == 1:", obj == 1);               // true

// 8. NaN is never equal to anything, even itself
console.log("NaN == NaN:", NaN == NaN);             // false
console.log("NaN === NaN:", NaN === NaN);            // false

// 9. Booleans coerce to numbers first when compared to non-booleans
console.log("true == 1:", true == 1);              // true
console.log("true == '1':", true == "1");            // true
console.log("true == 2:", true == 2);              // false

// 10. false equals many things unexpectedly
console.log("false == 0:", false == 0);             // true
console.log("false == '':", false == "");             // true
console.log("false == []:", false == []);             // true
console.log("false == '0':", false == "0");            // true
