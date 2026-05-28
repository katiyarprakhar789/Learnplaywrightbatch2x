let x = prompt("enter the number");

x = Number(x);

if (x % 2 === 0) {
    console.log(x + "x is even number");
}
else {
    console.log(x + "x is odd number");
}

// this will not gonna work in node.js
//u can use readline or promt sync (but in real time we will use playwright to take inputs)