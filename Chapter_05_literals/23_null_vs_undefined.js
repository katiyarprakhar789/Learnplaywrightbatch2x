// ========================================
// NULL vs UNDEFINED in JavaScript
// ========================================

/*
 * UNDEFINED:
 * - Represents a variable that has been declared but not assigned a value
 * - Automatically assigned by JavaScript to uninitialized variables
 * - Also returned when accessing object properties that don't exist
 * - typeof undefined returns "undefined"
 * - It is a primitive type in JavaScript
 */

let notAssigned;
console.log("Undefined variable:", notAssigned);           // undefined
console.log("Type of undefined:", typeof notAssigned);     // "undefined"

/*
 * NULL:
 * - Represents the intentional absence of any object value
 * - Must be explicitly assigned by the programmer
 * - Often used to indicate that a variable should have no value
 * - typeof null returns "object" (this is a known bug in JavaScript)
 * - It is also a primitive type in JavaScript
 */

let emptyValue = null;
console.log("Null variable:", emptyValue);                   // null
console.log("Type of null:", typeof emptyValue);             // "object" (known bug)

// ========================================
// KEY DIFFERENCES
// ========================================

// 1. Assignment
let a;                  // undefined - automatically assigned
let b = null;           // null - explicitly assigned

// 2. Type
console.log(typeof undefined);  // "undefined"
console.log(typeof null);       // "object" (historical bug in JS)

// 3. Equality Comparison
console.log(null == undefined);     // true  (loose equality - they are equal in value)
console.log(null === undefined);    // false (strict equality - different types)

// 4. Arithmetic Operations
console.log(null + 5);              // 5     (null coerces to 0)
console.log(undefined + 5);         // NaN   (undefined coerces to NaN)

// 5. Boolean Context
console.log(Boolean(null));           // false
console.log(Boolean(undefined));        // false
console.log(null ? "truthy" : "falsy");        // "falsy"
console.log(undefined ? "truthy" : "falsy");  // "falsy"

// 6. Checking for null or undefined
function checkValue(value) {
    if (value === null) {
        return "Value is explicitly null";
    } else if (value === undefined) {
        return "Value is undefined";
    } else {
        return "Value exists: " + value;
    }
}

console.log(checkValue(null));        // "Value is explicitly null"
console.log(checkValue(undefined));   // "Value is undefined"
console.log(checkValue(42));          // "Value exists: 42"

// 7. Object Property Access
let obj = {};
console.log(obj.nonExistent);         // undefined (property doesn't exist)

let obj2 = { name: null };
console.log(obj2.name);               // null (property exists but set to null)
console.log(obj2.age);                // undefined (property doesn't exist)

// 8. Function Parameters
function greet(name) {
    // If no argument passed, name is undefined
    console.log("Hello " + (name || "Guest"));
}

greet();              // "Hello Guest" (name is undefined)
greet(null);          // "Hello Guest" (null is falsy)
greet("Alice");       // "Hello Alice"

// 9. JSON Serialization
let data = {
    active: null,
    name: undefined
};

console.log(JSON.stringify(data));    // '{"active":null}' (undefined is omitted)

// ========================================
// SUMMARY TABLE
// ========================================

/*
 * | Feature          | null                  | undefined                |
 * |------------------|-----------------------|--------------------------|
 * | Meaning          | Intentional absence   | Not initialized          |
 * | Type             | object (bug)          | undefined                |
 * | Assignment       | Manual                | Automatic                |
 * | JSON.stringify   | Included              | Omitted                  |
 * | Number coercion  | 0                     | NaN                      |
 * | == comparison    | true with undefined   | true with null           |
 * | === comparison   | false with undefined  | false with null          |
 */

// ========================================
// BEST PRACTICES
// ========================================

// Use null when you want to explicitly indicate "no value"
let user = null;  // No user is logged in

// Use undefined check to see if something is initialized
let config;
if (config === undefined) {
    config = { default: true };
}

// Modern way to check for null OR undefined (nullish)
let value = null;
console.log(value ?? "default");  // "default" (nullish coalescing)

let value2;
console.log(value2 ?? "default");  // "default" (nullish coalescing)

let value3 = 0;
console.log(value3 ?? "default");  // 0 (0 is not nullish!)

// Optional chaining returns undefined if property doesn't exist
let user2 = { profile: null };
console.log(user2?.profile?.name);  // undefined (no error thrown)

// ========================================
// COMMON USE CASES
// ========================================

// 1. Resetting a variable
let timer = setInterval(() => {}, 1000);
// Later...
clearInterval(timer);
timer = null;  // Explicitly clear reference

// 2. Function returning nothing
function doSomething() {
    // No return statement - returns undefined
}
console.log(doSomething());  // undefined

// 3. Checking if value exists (not null or undefined)
function processData(data) {
    if (data != null) {  // Catches both null and undefined (but not other falsy values)
        console.log("Processing:", data);
    }
}

processData(null);        // Doesn't process
processData(undefined);   // Doesn't process
processData(0);           // Processes! (0 is not null/undefined)
processData("");          // Processes! (empty string is not null/undefined)

// ========================================
// QUICK REFERENCE
// ========================================

/*
 * Use strict equality for precise checks:
 *   - value === null     // Only true if value is null
 *   - value === undefined // Only true if value is undefined
 * 
 * Use nullish coalescing (??) for defaults:
 *   - value ?? defaultValue  // Uses default if null or undefined
 * 
 * Avoid:
 *   - typeof null === "object" (use === null instead)
 *   - value == null (unless you specifically want loose equality)
 */

// End of null vs undefined explanation
