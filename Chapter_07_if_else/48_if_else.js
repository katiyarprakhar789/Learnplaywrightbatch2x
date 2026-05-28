let age = "10"
if (age > 18) {
    console.log("You are  adult")
} else if (age < 18) { console.log("you are a child") }
else { console.log("you are dead") };


let number = 7
if (7 % 2 === 0) {
    console.log("this is a even number")

} else { console.log("its odd number") }

let marks = -1
if (marks >= 90) {
    console.log("Your grade is A")
}
else if (marks >= 80 && marks <= 89) {
    console.log("Your grade is B")
}
else if (marks >= 70 && marks <= 79) {
    console.log("Your grade is c")
}
else if (marks >= 60 && marks <= 69) {
    console.log("Your grade is D")
}

else { console.log("You are fail") };

//leap year program
//divisible by 4 and not divisible by 100
//or divisible by 400

let year = 2026
if ((year % 4 === 0 && year % 100 !== 0) || year % 400 === 0) {
    console.log("This is a leap year")
}
else { console.log("This is not a leap year") };
