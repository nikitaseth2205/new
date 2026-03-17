const arr = [1,2,5,3]
const arr2=[3,5,7]
const arr3= arr.sort((a,b)=> a-b)
const arr4= arr2.sort((a,b)=> a-b)
const arr5 = [...arr3,...arr4]
 const arr6= arr5.sort((a,b)=> a-b)
 console.log(arr5)
 console.log(arr6)
 