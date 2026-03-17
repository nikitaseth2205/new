const arr = [1,3,5,4]
const arr1 = arr.slice(0,2)
const arr2 = arr.slice(2,arr.length)
const arr3 = [...arr2,...arr1]
console.log(arr)
console.log(arr3)