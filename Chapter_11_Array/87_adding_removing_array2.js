// Adding and Removing Elements from the Beginning of an Array

// ============================================
// 1. unshift() - Add elements to the beginning
// ============================================

let fruits = ['banana', 'chango'];
console.log("Original array:", fruits);

fruits.unshift('apple', 'mango');
console.log("After unshift('apple', 'mango'):", fruits);
// Output: ['apple', 'mango', 'banana', 'cherry']


// ============================================
// 2. shift() - Remove the first element
// ============================================

let vegetables = ['carrot', 'broccoli', 'spinach'];
console.log("\nOriginal array:", vegetables);

let removed = vegetables.shift();
console.log("Removed element:", removed); // 'carrot'
console.log("After shift():", vegetables); // ['broccoli', 'spinach']


// ============================================
// 3. splice() - Add/Remove/Replace at any position
// ============================================
// Syntax: array.splice(startIndex, deleteCount, item1, item2, ...)
// Returns: Array of removed elements

// --- Rule 1: Remove elements from any position ---
let numbers = [1, 2, 3, 4, 5];
console.log("\nOriginal array:", numbers);

let removedNumbers = numbers.splice(0, 2); // start at index 0, remove 2 items
console.log("After splice(0, 2):", numbers); // [3, 4, 5]
console.log("Removed elements:", removedNumbers); // [1, 2]

// Remove from middle
let months = ['Jan', 'Feb', 'March', 'April', 'May'];
console.log("\nOriginal array:", months);

months.splice(2, 1); // remove 1 item at index 2
console.log("After splice(2, 1):", months); // ['Jan', 'Feb', 'April', 'May']

// Remove from end (using negative index)
let letters = ['A', 'B', 'C', 'D', 'E'];
console.log("\nOriginal array:", letters);

letters.splice(-2, 1); // remove 1 item starting from 2nd last
console.log("After splice(-2, 1):", letters); // ['A', 'B', 'C', 'E']


// --- Rule 2: Add elements at any position ---
let colors = ['green', 'blue'];
console.log("\nOriginal array:", colors);

colors.splice(0, 0, 'red', 'yellow'); // at index 0, remove 0, add items
console.log("After splice(0, 0, 'red', 'yellow'):", colors); // ['red', 'yellow', 'green', 'blue']

// Add in the middle
let animals = ['cat', 'dog', 'fish'];
console.log("\nOriginal array:", animals);

animals.splice(2, 0, 'hamster', 'rabbit'); // add before 'fish'
console.log("After splice(2, 0, 'hamster', 'rabbit'):", animals); // ['cat', 'dog', 'hamster', 'rabbit', 'fish']

// Add at the end
let cities = ['New York', 'London'];
console.log("\nOriginal array:", cities);

cities.splice(cities.length, 0, 'Paris', 'Tokyo'); // add at end
console.log("After splice(cities.length, 0, 'Paris', 'Tokyo'):", cities); // ['New York', 'London', 'Paris', 'Tokyo']


// --- Rule 3: Replace elements ---
let scores = [85, 90, 78, 92];
console.log("\nOriginal array:", scores);

let replaced = scores.splice(1, 2, 95, 88); // replace 2 items starting at index 1
console.log("After splice(1, 2, 95, 88):", scores); // [85, 95, 88, 92]
console.log("Replaced elements:", replaced); // [90, 78]


// --- Rule 4: Remove all elements from a position ---
let items = ['pen', 'pencil', 'eraser', 'ruler', 'sharpener'];
console.log("\nOriginal array:", items);

items.splice(2); // remove everything from index 2 onwards
console.log("After splice(2):", items); // ['pen', 'pencil']


// --- Rule 5: Using negative start index ---
let days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
console.log("\nOriginal array:", days);

days.splice(-1, 1, 'Saturday', 'Sunday'); // replace last item with two items
console.log("After splice(-1, 1, 'Saturday', 'Sunday'):", days); // ['Mon', 'Tue', 'Wed', 'Thu', 'Saturday', 'Sunday']


// ============================================
// Quick Reference
// ============================================
// unshift(item1, item2...)  -> Add to start
// shift()                  -> Remove from start
// splice(start, count)     -> Remove 'count' items from 'start'
// splice(start, 0, item1...) -> Add items at 'start'
// splice(start, count, item1...) -> Replace 'count' items at 'start'
// splice(-n)               -> Start from nth item from end
