const prompt = require("prompt-sync")();
let bill= Number(prompt("Enter the total amount: "))
 function billdiscount(){
  if (bill>1000){
    console.log("10% discount granted")
    let b= bill*0.01
    bill= bill-b
    console.log(bill +" is the total amaount")
  }
  else{
    console.log(bill+" is the total amaount")
  }
 }

 billdiscount()