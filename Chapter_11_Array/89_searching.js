let result = ["pass", "fail", "error", "fail", "skip"]

//indexof returns first index or -1 ef element not found
console.log(result.indexOf("fail"));

//lastindexof- searches from end
console.log(result.lastIndexOf("fail"));

//includes return bulean

console.log(result.includes("error"))
console.log(result.includes("abc"))