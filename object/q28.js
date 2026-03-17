const number = (a) =>{
  if(a==1){
    console.log("number is 1 = not prime")
  }
  else if(a % Math.sqrt(a) !=0){
    console.log("number is prime")
  }
  else{
    console.log("number is not prime")
  }
}

number (6)
