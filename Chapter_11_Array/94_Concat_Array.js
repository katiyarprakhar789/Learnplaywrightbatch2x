a = [1, 2, 3]
b = [4, 5, 6]

e = (a + b)
console.log(e)// this is wrong method to adding the arrays 
let c = a.concat(b)
console.log(c)


//best way is concating the arrays is spred(modernway)
let d = [...a, ...b]
console.log(d);


