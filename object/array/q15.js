//array creation 
console.log(Array.of(1,2,3))

console.log(Array.from("qa"))

const arr = new Array(3)
arr[0] = 1
arr[1] =2

console.log(arr)

const arr1 = new Array(3).fill(1)
console.log(arr1)

arr2 = new Array(3).fill(1).map((a,b)=> a+b)
console.log(arr2)