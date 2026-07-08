var a = 10//Global scope
console.log(a);

function printhello() {
    console.log("This is testing academy");
    var a = 20;//local scope
    console.log(a);

}
printhello()
// var can be re-assigned, redeclared
//var is function scoped

//only latest value of variable will be picked in the function 