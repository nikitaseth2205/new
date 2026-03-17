//check if number lies between 10 and 50 and whether it is even
 
const prompt = require("prompt-sync")();
function numcheck() {
let a= Number(prompt("Enter a number: "))
if (a<=50 && a>=10){
  if(a%2===0){
    console.log(a+" lies between 10-50 and is an even number")
  }
  else{
    console.log(a+" lies between 10-50 and is an odd number")
  }
}
else{
  console.log("enter a number between 10-50")
}}

numcheck();