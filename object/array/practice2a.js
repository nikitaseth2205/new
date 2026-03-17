/*const arr =[1,2,3,4,4]
arr2=[]
for(let i =0;i<arr.length;i++){
  for(let j= 1 ;j<arr.length;j++){
    if(arr[i]!== arr[j]){
      arr2.push(arr[i])
     
    }
   
  }
    console.log(arr2)
}*/

const arr = [1,2,3,4,4];
const arr2 = [];

for (let i = 0; i < arr.length; i++) {
  let isDuplicate = false;

  for (let j = 0; j < arr2.length; j++) {
    if (arr[i] === arr2[j]) {
      isDuplicate = true;
      break;
    }
  }

  if (!isDuplicate) {
    arr2.push(arr[i]);
  }
}

console.log(arr2);
