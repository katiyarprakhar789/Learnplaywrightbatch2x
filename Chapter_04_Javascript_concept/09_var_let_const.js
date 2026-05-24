/*
 * =============================================================================
 * Comparison: var vs let vs const
 * =============================================================================
 *
 * | Feature             | var                         | let                         | const                       |
 * |---------------------|-----------------------------|-----------------------------|-----------------------------|
 * | Scope               | Function-scoped             | Block-scoped                | Block-scoped                |
 * | Hoisting            | Hoisted (initialized with   | Hoisted (TDZ - Temporal     | Hoisted (TDZ - Temporal     |
 * |                     | undefined)                  | Dead Zone)                  | Dead Zone)                  |
 * | Reassignment        | Allowed                     | Allowed                     | Not Allowed                 |
 * | Redeclaration       | Allowed in same scope       | Not Allowed in same scope   | Not Allowed in same scope   |
 * | TDZ (Temporal Dead  | No                          | Yes                         | Yes                         |
 * | Zone)               |                             |                             |                             |
 * | Must be initialized | No                          | No                          | Yes (at declaration)        |
 * | Global Object       | Creates property on global  | Does not create property    | Does not create property    |
 * | Property            | object (e.g., window in     | on global object            | on global object            |
 * |                     | browsers)                   |                             |                             |
 *
 * =============================================================================
 */

// ============================================================================
// 1. SCOPE DEMONSTRATION
// ============================================================================

// --- var is function-scoped ---
function varScopeDemo() {
    if (true) {
        var x = 10;
    }
    console.log("var x inside function (outside block):", x); // Accessible: 10
}
varScopeDemo();

// --- let and const are block-scoped ---
function letConstScopeDemo() {
    if (true) {
        let y = 20;
        const z = 30;
        console.log("let y inside block:", y);     // Accessible: 20
        console.log("const z inside block:", z); // Accessible: 30
    }
    // console.log(y); // ReferenceError: y is not defined
    // console.log(z); // ReferenceError: z is not defined
}
letConstScopeDemo();

// ============================================================================
// 2. HOISTING DEMONSTRATION
// ============================================================================

// --- var hoisting ---
function varHoistingDemo() {
    console.log("var before declaration:", a); // undefined (hoisted & initialized)
    var a = 5;
    console.log("var after declaration:", a); // 5
}
varHoistingDemo();

// --- let / const hoisting (TDZ) ---
function letConstHoistingDemo() {
    // console.log(b); // ReferenceError: Cannot access 'b' before initialization (TDZ)
    let b = 15;
    console.log("let after declaration:", b); // 15

    // console.log(c); // ReferenceError: Cannot access 'c' before initialization (TDZ)
    const c = 25;
    console.log("const after declaration:", c); // 25
}
letConstHoistingDemo();

// ============================================================================
// 3. REASSIGNMENT & REDECLARATION
// ============================================================================

// --- var can be reassigned and redeclared ---
var name = "Alice";
var name = "Bob"; // Allowed (redeclaration)
name = "Charlie"; // Allowed (reassignment)
console.log("var name:", name);

// --- let can be reassigned but NOT redeclared ---
let age = 25;
// let age = 30; // SyntaxError: Identifier 'age' has already been declared
age = 30;        // Allowed (reassignment)
console.log("let age:", age);

// --- const cannot be reassigned or redeclared ---
const PI = 3.14159;
// const PI = 3.14; // SyntaxError: Identifier 'PI' has already been declared
// PI = 3.14;       // TypeError: Assignment to constant variable
console.log("const PI:", PI);

// NOTE: const objects/arrays can have their contents modified (only binding is constant)
const person = { name: "John" };
person.name = "Jane"; // Allowed - mutating the object
console.log("const object mutation:", person);
// person = {}; // TypeError: Assignment to constant variable

// ============================================================================
// 4. GLOBAL OBJECT PROPERTY
// ============================================================================

var globalVar = "I am global";
// In browser environment: window.globalVar === "I am global"

let globalLet = "I am not on global object";
const globalConst = "I am not on global object";
// In browser environment: window.globalLet and window.globalConst are undefined

console.log("\n=== Summary ===");
console.log("Use 'const' by default.");
console.log("Use 'let' when you need to reassign a value.");
console.log("Avoid 'var' in modern JavaScript to prevent scope-related bugs.");
