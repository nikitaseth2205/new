const prompt = require("prompt-sync")();
let a = Number(prompt("Enter number: "))

function numcheck(){
  if( a >0){
    console.log(a+ " is positive")
  }
  else if(a<0){
    console.log(a+" is negative")
  }
  else{
    console.log(a+ "is zero")
  }
}

numcheck();