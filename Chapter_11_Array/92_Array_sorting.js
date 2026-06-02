arr = ["apple", "banana", "ox", "grapes", "cherr"]

arr.sort()
console.log(arr)


arr2 = [1, 3, 10, 22, 100, 30]
arr.sort()
console.log(arr2)

//this are sorted as called(Natural or lexiographic sorting)

// for real sorting we need to use this function
arr3 = [1, 3, 10, 22, 100, 30]
arr3.sort((a, b) => a - b);
console.log(arr3);

//for reverse sorting

arr3.sort((a, b) => b - a);
console.log(arr3);