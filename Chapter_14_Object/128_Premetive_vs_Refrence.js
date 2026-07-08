// Primitive (copy by value)
let a = 10;
let b = a;    // copies the VALUE 10 into b
b = 20;
console.log(a); // 10 — unchanged, they're independent

// Reference (copy by reference)
let obj1 = { x: 10 };
let obj2 = obj1; // copies the REFERENCE (address), not the object
obj2.x = 20;
console.log(obj1.x); // 20 — changed, same object
Primitives(string, number, boolean, null, undefined, symbol, bigint) are stored directly in the variable — 
assigning copies the actual value.Two independent copies.
Objects(arrays, functions, dates, etc.) store a reference / address — 
assigning copies only the address.Two variables pointing to one thing.