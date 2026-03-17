// largest of three numbers 

const prompt = require("prompt-sync")();
let a = Number(prompt("Enter number 1: "))
let b = Number(prompt("Enter number 2: "))
let c = Number(prompt("Enter number 3: "))

function greatestnum(){
if(a!=b && b!=c ){
  if (a>b && a>c){
    console.log(a+" is greatest")
  }
  else if(b>c){
    console.log(b+" is greatest")
  }
  else if(c>b){
    console.log(c +"is greatest")
  }
  else{
    console.log("number 2 and number 3 are equals")
   
  }
}
else{
  console.log("you have entered equals , please re-enter")
}
}
greatestnum();