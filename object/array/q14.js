function total(...value){
  return value.reduce((a,b)=>a*b)
}
console.log(total(1,2,3,4,5))