const a = { name: "Alice" };  // object created in memory, 'a' holds a reference to it

// a is the reference

//Note:in json both key and value have double qutes jsonString = '{"name":"Alice"}'

//how to call a object
let b = { status: "pass" }
console.log(b.status);
// second way to call
console.log(b["status"])

//let original = { value: 10 };
let copy = original;     // copies the reference, not the object
copy.value = 20;

console.log(original.value); // 20 — same object, changed through 'copy'
Short explanation: original holds a reference (pointer) to the object. copy = original copies that pointer, 
not the object itself. Both variables point to the same object in memory, so mutating through one affects the other.    