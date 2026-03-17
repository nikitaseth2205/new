const larger = (x,y) => {
  if (x>y){
    console.log(x + "is larger")
  }
  else if (x == y){
    console.log( x + " and "+y +" are equals")
  }
  else{
    console.log(y +" is larger")
  }
}
larger(3,4)

const findMax = (a, b) => Math.max(a, b);
console.log(findMax(10, 25));
