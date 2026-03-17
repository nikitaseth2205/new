const prompt = require("prompt-sync")();
function leapyear(){
  let a= Number(prompt("enter a year: "))
 if((a%400===0 )|| (a%100 !==0)){
  console.log(a +" is a leap year")
 }
 else{
  console.log(a+" is not a leap year")
 }

}
leapyear();
